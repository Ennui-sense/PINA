export type Rate = {
  id: string;
  title: string;
  price: number;
	imageSrc: string;
  inclusions: string[] 
};

import { sanity } from "~/lib/sanity";

const ratesQuery = `
  *[_type == "rateItem"] | order(price asc, _createdAt asc) {
    "id": _id,
    title,
    price,
		inclusions,
		"imageSrc": image.asset->url
  }
`;

export function getRates() {
  return sanity.fetch<Rate[]>(ratesQuery);
}
