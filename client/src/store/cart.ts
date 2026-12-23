import { atom } from "recoil";

export interface CartItem {
  id: string | number;
  quantity: number;
  cartId: string;
  product: {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
  };
}

export const itemsState = atom<CartItem[]>({
  key: "itemsState",
  default: [],
});

export const cartOpenState = atom<boolean>({
  key: "cartOpenState",
  default: false,
});
