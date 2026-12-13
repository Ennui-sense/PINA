export type Rate = {
  id: string;
  title: string;
  price: number;
	imageSrc: string;
  inclusions: string[] 
};

import { fetchItems } from "~/lib/sanity";

const ratesQuery = `
  *[_type == "rateItem"] | order(price asc, _createdAt asc) {
    "id": _id,
    title,
    price,
    "inclusions": coalesce(inclusions, []),
		"imageSrc": image.asset->url
  }
`;

export function getRates() {
  return fetchItems<Rate>(ratesQuery);
}
