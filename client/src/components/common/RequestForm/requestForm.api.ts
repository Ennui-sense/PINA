import type { RequestFormValues } from "~/schemas/requestSchema";
import { URL_API } from "~/data/constants";
import { formatMessage } from "~/lib/formatResult";

export async function sendRequest(values: RequestFormValues) {
  const response = await fetch(URL_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: import.meta.env.VITE_CHAT_ID,
      parse_mode: "HTML",
      text: formatMessage(values),
    }),
  });

  if (!response.ok) {
    throw new Error(`Не удалось отправить заявку: ${response.status}`);
  }
}
