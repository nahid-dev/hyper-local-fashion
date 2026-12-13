import type { Category } from "@/types/catalog";

export const categories: Category[] = [
  {
    id: "clothes",
    name: "Clothes",
    slug: "clothes",
    description:
      "Everyday essentials, ethnic wear, and seasonal apparel from neighbourhood boutiques.",
    image: "/images/hlf-womens.jpg",
  },
  {
    id: "shoes",
    name: "Shoes",
    slug: "shoes",
    description:
      "Sneakers, loafers, sandals, and occasion footwear available for fast local delivery.",
    image: "/images/hlf-mens.jpg",
  },
  {
    id: "bags",
    name: "Bags",
    slug: "bags",
    description:
      "Totes, crossbody bags, backpacks, and everyday carry crafted by local brands.",
    image: "/images/hlf-hero.jpg",
  },
];
