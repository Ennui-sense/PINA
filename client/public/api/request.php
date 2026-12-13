<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status): void
{
    http_response_code($status);
    echo json_encode(['ok' => $status === 200]);
    exit;
}

function readFields(): array
{
    $body = file_get_contents('php://input', false, null, 0, 16385);
    if ($body === false || strlen($body) > 16384) {
        respond(413);
    }

    $input = json_decode($body, true, 4);
    if (!is_array($input)) {
        respond(400);
    }

    $fields = [];
    foreach (['name' => 25, 'contact' => 18, 'date' => 10, 'guests' => 3, 'eventFormat' => 70, 'comment' => 500] as $key => $limit) {
        $value = $input[$key] ?? '';
        if (!is_string($value) || preg_match_all('/./us', $value) > $limit) {
            respond(422);
        }
        $fields[$key] = trim($value);
        if ($key !== 'comment' && preg_match('/[\r\n]/', $value)) {
            respond(422);
        }
    }

    if (!preg_match('/^.{2,}$/u', $fields['name'])
        || !preg_match('/^\+7 \([0-9]{3}\) [0-9]{3}-[0-9]{2}-[0-9]{2}$/D', $fields['contact'])
        || ($fields['guests'] !== '' && !preg_match('/^[1-9][0-9]{0,2}$/D', $fields['guests']))) {
        respond(422);
    }

    $date = $fields['date'];
    if ($date !== '') {
        $today = new DateTimeImmutable('today', new DateTimeZone('Asia/Yekaterinburg'));
        if (!preg_match('/^([0-9]{4})-([0-9]{2})-([0-9]{2})$/D', $date, $parts)
            || !checkdate((int) $parts[2], (int) $parts[3], (int) $parts[1])
            || $date < $today->format('Y-m-d')
            || $date > $today->modify('+1 year')->format('Y-m-d')) {
            respond(422);
        }
    }
    return $fields;
}

function formatMessage(array $fields): string
{
    $lines = ['Новая заявка на бар!', ''];
    $labels = [
        'name' => 'Имя', 'contact' => 'Номер телефона', 'date' => 'Дата мероприятия',
        'guests' => 'Количество гостей', 'eventFormat' => 'Формат мероприятия', 'comment' => 'Комментарий',
    ];
    foreach ($labels as $key => $label) {
        if ($fields[$key] !== '') {
            $lines[] = $label . ': ' . $fields[$key];
        }
    }
    return implode("\n", $lines);
}

// До пяти попыток в минуту с одного адреса. Данные заявок на диск не пишем.
function limitRequests(string $token): void
{
    $key = hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $token);
    $path = sys_get_temp_dir() . '/pina-' . hash_hmac('sha256', __FILE__, $token);
    $file = fopen($path, 'c+');
    if (!$file || !flock($file, LOCK_EX)) {
        respond(503);
    }

    $now = time();
    $entries = json_decode(stream_get_contents($file), true) ?: [];
    $entries = array_filter($entries, fn($item) => $item['until'] > $now);
    $entries[$key] ??= ['until' => $now + 60, 'count' => 0];
    if (++$entries[$key]['count'] > 5) {
        fclose($file);
        respond(429);
    }
    rewind($file);
    $json = json_encode($entries);
    if (!ftruncate($file, 0) || fwrite($file, $json) !== strlen($json)) {
        respond(503);
    }
    fclose($file);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    respond(415);
}

$fields = readFields();
$configPath = dirname(__DIR__, 2) . '/pina-telegram.php';
$config = is_readable($configPath) ? require $configPath : [];
if (empty($config['token']) || empty($config['chat_id']) || !function_exists('curl_init')) {
    error_log('PINA: check private Telegram configuration and PHP cURL');
    respond(503);
}

limitRequests($config['token']);
$curl = curl_init('https://api.telegram.org/bot' . $config['token'] . '/sendMessage');
curl_setopt_array($curl, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 12,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_POSTFIELDS => json_encode([
        'chat_id' => $config['chat_id'],
        'text' => formatMessage($fields),
        'link_preview_options' => ['is_disabled' => true],
    ], JSON_UNESCAPED_UNICODE),
]);

$response = curl_exec($curl);
$status = curl_getinfo($curl, CURLINFO_HTTP_CODE);
$result = is_string($response) ? json_decode($response, true) : null;
if ($status !== 200 || ($result['ok'] ?? false) !== true) {
    error_log('PINA: Telegram HTTP ' . $status . ', cURL ' . curl_errno($curl));
    respond(502);
}
respond(200);
