import firstCaseImageSrc from "~/assets/images/cases/1.jpg";
import secondCaseImageSrc from "~/assets/images/cases/2.jpg";
import thirdCaseImageSrc from "~/assets/images/cases/3.jpg";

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

import { sanity } from "~/lib/sanity";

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
  return sanity.fetch<Case[]>(casesQuery);
}

export const CASES: Case[] = [
  {
    id: "1",
    imageSrc: firstCaseImageSrc,
    imagesSrc: [firstCaseImageSrc, secondCaseImageSrc, thirdCaseImageSrc],
    date: "Июль 2026",
    title: "Выездной коктейльный бар",
    description: "Бармен готовит авторские коктейли на площадке",
    details: {
      format: {
        label: "Формат",
        value: "Частное мероприятие / день рождения1123",
      },
      city: { label: "Город", value: "г. Пермь" },
      location: {
        label: "Локация",
        value: "Загородная площадка с летней террасой",
      },
      guestsCount: { label: "Гости", value: 35 },
      conception: {
        label: "Концепция",
        value:
          "Лёгкий летний вечер, цветочные мотивы, сезонные ингредиенты и авторские коктейли",
      },
      idea: {
        label: "Главная идея",
        value:
          "Создать не просто бар с напитками, а отдельную атмосферную точку мероприятия, куда гостям хочется возвращаться",
      },
    },
  },
  {
    id: "2",
    imageSrc: secondCaseImageSrc,
    imagesSrc: [firstCaseImageSrc, secondCaseImageSrc, thirdCaseImageSrc],
    date: "Август 2026",
    title: "Авторская подача",
    description: "Коктейль с цветочным декором и контрастными слоями",
    details: {
      format: {
        label: "Формат",
        value: "Частное мероприятие / день рождения5436436",
      },
      city: { label: "Город", value: "г. Пермь" },
      location: {
        label: "Локация",
        value: "Загородная площадка с летней террасой",
      },
      guestsCount: { label: "Гости", value: 35 },
      conception: {
        label: "Концепция",
        value:
          "Лёгкий летний вечер, цветочные мотивы, сезонные ингредиенты и авторские коктейли",
      },
      idea: {
        label: "Главная идея",
        value:
          "Создать не просто бар с напитками, а отдельную атмосферную точку мероприятия, куда гостям хочется возвращаться",
      },
    },
  },
  {
    id: "3",
    imageSrc: thirdCaseImageSrc,
    imagesSrc: [firstCaseImageSrc, secondCaseImageSrc, thirdCaseImageSrc],
    date: "Август 2026",
    title: "Коктейли для гостей",
    description: "Напитки готовятся у стойки прямо во время события",
    details: {
      format: {
        label: "Формат",
        value: "Частное мероприятие / день рождения98058",
      },
      city: { label: "Город", value: "г. Пермь" },
      location: {
        label: "Локация",
        value: "Загородная площадка с летней террасой",
      },
      guestsCount: { label: "Гости", value: 35 },
      conception: {
        label: "Концепция",
        value:
          "Лёгкий летний вечер, цветочные мотивы, сезонные ингредиенты и авторские коктейли",
      },
      idea: {
        label: "Главная идея",
        value:
          "Создать не просто бар с напитками, а отдельную атмосферную точку мероприятия, куда гостям хочется возвращаться",
      },
    },
  },
  {
    id: "4",
    imageSrc: thirdCaseImageSrc,
    imagesSrc: [firstCaseImageSrc, secondCaseImageSrc, thirdCaseImageSrc],
    date: "Август 2026",
    title: "Коктейли для гостей",
    description: "Напитки готовятся у стойки прямо во время события",
    details: {
      format: {
        label: "Формат",
        value: "Частное мероприятие / день рождения98058",
      },
      city: { label: "Город", value: "г. Пермь" },
      location: {
        label: "Локация",
        value: "Загородная площадка с летней террасой",
      },
      guestsCount: { label: "Гости", value: 35 },
      conception: {
        label: "Концепция",
        value:
          "Лёгкий летний вечер, цветочные мотивы, сезонные ингредиенты и авторские коктейли",
      },
      idea: {
        label: "Главная идея",
        value:
          "Создать не просто бар с напитками, а отдельную атмосферную точку мероприятия, куда гостям хочется возвращаться",
      },
    },
  },
];
