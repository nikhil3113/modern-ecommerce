export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

export const API_URL = import.meta.env.VITE_SERVER_URL as string;
export const USER_TOKEN_KEY = import.meta.env.VITE_USER_TOKEN as string;
export const ADMIN_TOKEN_KEY = import.meta.env.VITE_ADMIN_TOKEN as string;

export const CATEGORIES = ["All", "Audio", "Wearables", "Workspace", "Everyday"] as const;
export type Category = (typeof CATEGORIES)[number];
export type NamedCategory = Exclude<Category, "All">;

export function getCategory(product: Pick<Product, "name">): NamedCategory {
  const name = product.name.toLowerCase();
  if (/speaker|headset|earphone|earbud|bullets|audio|sony|marshall/.test(name)) return "Audio";
  if (/watch/.test(name)) return "Wearables";
  if (/laptop|keyboard|asus|vivobook|desk/.test(name)) return "Workspace";
  return "Everyday";
}

export const PRODUCT_TONES = [
  "#EAE3D5",
  "#F2D186",
  "#ECBEC9",
  "#C9DBC2",
  "#C7D1FF",
  "#F3C7B0",
];

export function productTone(seed: string | number): string {
  const text = String(seed);
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) | 0;
  }
  return PRODUCT_TONES[Math.abs(hash) % PRODUCT_TONES.length];
}

export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

export function displayName(name: string): string {
  const trimmed = name.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export function cleanDescription(description: string): string {
  return description.replace(/\s+/g, " ").trim();
}

export const HERO_IMAGE =
  "https://res.cloudinary.com/dpnegf1rs/image/upload/v1726856645/speaker_xg4hgl.jpg";

export const CATEGORY_ART: Record<NamedCategory, string> = {
  Audio: "https://res.cloudinary.com/dpnegf1rs/image/upload/v1726856645/speaker_xg4hgl.jpg",
  Wearables: "https://res.cloudinary.com/dpnegf1rs/image/upload/v1726909696/watch_4_tafjlm.png",
  Workspace: "https://res.cloudinary.com/dpnegf1rs/image/upload/v1726909338/laptop_ngafhi.png",
  Everyday: "https://res.cloudinary.com/dpnegf1rs/image/upload/v1726909177/bag_qszpdn.png",
};

export const AVATAR_TONES = ["#DDF45B", "#EDB7C5", "#BFCBFF", "#F2CE6B", "#C6D6BE"];
