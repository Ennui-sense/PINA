export type Case = {
  id: string;
  imageSrc: string;
  imagesSrc: string[];
  date: string;
  title: string;
  description: string;
  details: {
    format: { label: string; value: string };
    city: { label: string; value: string };
    location: { label: string; value: string };
    guestsCount: { label: string; value: number };
    conception: { label: string; value: string };
    idea: { label: string; value: string };
  };
};

import { fetchItems } from "~/lib/sanity";

const casesQuery = `
  *[_type == "caseItem"] | order(sortOrder asc, _createdAt asc) {
    "id": _id,
    title,
    description,
    date,
    "imageSrc": cover.asset->url,
    "imagesSrc": coalesce(gallery[].asset->url, []),
    "details": {
      "format": {
        "label": "Формат",
        "value": details.format
      },
      "city": {
        "label": "Город",
        "value": details.city
      },
      "location": {
        "label": "Локация",
        "value": details.location
      },
      "guestsCount": {
        "label": "Гости",
        "value": details.guestsCount
      },
      "conception": {
        "label": "Концепция",
        "value": details.conception
      },
      "idea": {
        "label": "Главная идея",
        "value": details.idea
      }
    }
  }
`;

export function getCases() {
  return fetchItems<Case>(casesQuery);
}
