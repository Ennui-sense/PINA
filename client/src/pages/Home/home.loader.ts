import { getCases } from "~/data/cases";

export async function homeLoader() {
  const cases = await getCases();

  return { cases };
}