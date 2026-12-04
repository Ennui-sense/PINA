import { createClient } from "@sanity/client";

export const sanity = createClient({
  projectId: "qjikmusw",
  dataset: "production",
  apiVersion: "2026-11-01",
  useCdn: true,
  perspective: "published",
});