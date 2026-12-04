import { getCases } from "~/data/cases";

export async function casesLoader() {
  const cases = await getCases();

  return { cases };
}
