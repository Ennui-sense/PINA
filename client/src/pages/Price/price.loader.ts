import { getRates } from "~/data/rates";

export async function ratesLoader() {
  const rates = await getRates();

  return { rates };
}
