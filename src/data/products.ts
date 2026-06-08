import { Product } from "@/lib/types";

export const products: Product[] = [
  {
    handle: "no-1-noir",
    name: "No.1 Noir",
    number: "No.1",
    tone: "noir",
    family: "Woody Amber",
    tagline: "Smoke, leather and warm resin after dark.",
    notes: {
      top: ["Bergamot", "Black Pepper"],
      heart: ["Leather", "Orris"],
      base: ["Amber", "Vetiver", "Oud"],
    },
    description:
      "A nocturnal signature built around smoked woods and soft leather. No.1 Noir opens sharp and citric, then settles into a long, resinous warmth that lingers close to the skin. Blended and bottled in London.",
    sizes: [
      { label: "50ml", price: 95 },
      { label: "100ml", price: 145 },
    ],
  },
  {
    handle: "no-1-blush",
    name: "No.1 Blush",
    number: "No.1",
    tone: "blush",
    family: "Floral Musk",
    tagline: "Powdered petals over a clean second-skin musk.",
    notes: {
      top: ["Pink Pepper", "Pear"],
      heart: ["Peony", "Rose Centifolia"],
      base: ["White Musk", "Cashmeran"],
    },
    description:
      "Soft, modern and quietly addictive. No.1 Blush layers dewy florals over a weightless musk for a scent that feels like fresh linen and warm skin. Vegan and cruelty-free.",
    sizes: [
      { label: "50ml", price: 95 },
      { label: "100ml", price: 145 },
    ],
  },
  {
    handle: "no-1-sand",
    name: "No.1 Sand",
    number: "No.1",
    tone: "sand",
    family: "Warm Spice",
    tagline: "Sunlit woods, dry spice and a thread of vanilla.",
    notes: {
      top: ["Cardamom", "Saffron"],
      heart: ["Cedar", "Tonka"],
      base: ["Sandalwood", "Vanilla", "Benzoin"],
    },
    description:
      "Golden and enveloping. No.1 Sand pairs dry spice with creamy sandalwood and a soft vanilla drydown — understated in the bottle, unforgettable on the skin.",
    sizes: [
      { label: "50ml", price: 95 },
      { label: "100ml", price: 145 },
    ],
  },
];

export function getProduct(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}
