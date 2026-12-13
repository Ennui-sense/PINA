import { createClient } from "@sanity/client";

const sanity = createClient({
  projectId: "qjikmusw",
  dataset: "production",
  apiVersion: "2026-11-01",
  useCdn: true,
  perspective: "published",
});

export async function fetchItems<T>(query: string) {
  try {
    return await sanity.fetch<T[]>(query);
  } catch (error) {
    console.error("Не удалось загрузить данные Sanity", error);
    return null;
  }
}
