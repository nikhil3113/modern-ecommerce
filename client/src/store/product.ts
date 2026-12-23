import { atom } from "recoil";
import type { Product } from "@/lib/catalog";

export const productIdState = atom<number | string>({
    key: "productIdState",
    default: "",
})

export const productState = atom<Product[]>({
    key: "productState",
    default: [],
})

export const ProductNamState = atom<string>({
    key: "ProductNamState",
    default: "",
})

export const ProductDescriptionState = atom<string>({
    key: "ProductDescriptionState",
    default: "",
})

export const ProductImageUrlState = atom<string>({
    key: "ProductImageUrlState",
    default: "",
})

export const ProductPriceState = atom<number>({
    key: "ProductPriceState",
    default: 0,
})