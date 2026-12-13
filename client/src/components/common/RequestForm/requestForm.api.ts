import type { RequestFormValues } from "~/schemas/requestSchema";

export async function sendRequest(values: RequestFormValues) {
  const response = await fetch("/api/request.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(20000),
  });

  if (!response.ok || (await response.json())?.ok !== true) {
    throw new Error(`Не удалось отправить заявку: ${response.status}`);
  }
}
