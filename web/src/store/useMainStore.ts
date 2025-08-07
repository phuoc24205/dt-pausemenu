import { create } from "zustand";

interface CarInfo {
  Info: string;
}

// interface Color {
//   Data: string;
//   Color: string;
// }

export interface CarData {
  SubInfo: string;
  CarInfo: { [key: string]: CarInfo };
  // Color: { [key: string]: Color };
  Price: number;
  CarLabel: string;
  CurBuy: number;
  Limit: number;
  UrlImg: string;
}

export interface ShopCar {
  CarData: { [key: string]: CarData };
}

export interface CartCarItem extends CarData {
  id: string;
}

export interface OpenData {
  show: boolean;
}

export interface CoinData {
  count: number;
  prefix: string;
}

export interface metaData {
  rate: number;
  upgrade: boolean;
}

export interface IsProgress {
  state: boolean;
}

export interface Inventory {
  metadata: metaData;
  slot: number;
  label: string;
  stack: boolean;
  close: boolean;
  name: string;
  weight: number;
  count: number;
}

export interface UpgarageData {
  inventory: { [key: string]: Inventory };
  upgrade: { [key: string]: Inventory };
  curitem: { [key: string]: Inventory };
  maxslot: number;
}

export interface ItemDonate {
  item: string;
  label: string;
  price: number;
  limit: number;
  review: boolean;
  citizen: boolean;
}

export interface ShopCoin {
  itemlist: { [key: string]: ItemDonate };
  previewTime: number;
}

export type CartItemDonate = {
  item: string;
  label: string;
  price: number;
  amount: number;
  limit: number;
  review: boolean;
  citizen: boolean;
};

export interface StatusData {
  openStatus: { [key: string]: boolean };
}

interface MainStore {
  coinData: CoinData;
  setCoinData: (data: CoinData) => void;

  shopCoin: ShopCoin;
  setShopCoin: (data: ShopCoin) => void;

  openData: OpenData;
  setOpenData: (data: OpenData) => void;

  statusData: StatusData;
  setStatusData: (data: StatusData) => void;

  shopCar: ShopCar;
  setShopCar: (data: ShopCar) => void;

  isProgress: IsProgress;
  setIsProgress: (data: IsProgress) => void;

  CartCarItems: CartCarItem[];
  addToCartCar: (item: CartCarItem) => void;
  clearCartCar: () => void;

  CartItemDonate: CartItemDonate[];
  addToCartItemDonate: (item: CartItemDonate) => void;
  clearCartItemDonate: () => void;
  removeFromCartItemDonate: (itemName: string) => void;
  updateItemAmount: (itemName: string, newAmount: number) => void;

  upgarageData: UpgarageData;
  setUpgarageData: (data: UpgarageData) => void;

  // Thêm hàm reset shop
  resetShop: () => void;
}

const useMainStore = create<MainStore>((set) => ({
  resetShop: () =>
    set({
      shopCar: { CarData: {} },
      CartCarItems: [],
      CartItemDonate: [],
      // reset thêm các state khác nếu cần
    }),
  coinData: { count: 0, prefix: "COIN" },
  setCoinData: (data) => set({ coinData: data }),

  shopCoin: { itemlist: {}, previewTime: 0 },
  setShopCoin: (data) => set({ shopCoin: data }),

  isProgress: { state: false },
  setIsProgress: (data) => set({ isProgress: data }),

  openData: { show: false },
  setOpenData: (data) => set({ openData: data }),

  statusData: { openStatus: {} },
  setStatusData: (data) => set({ statusData: data }),

  shopCar: { CarData: {} },
  setShopCar: (data) => set({ shopCar: data }),

  CartCarItems: [],
  addToCartCar: (item) =>
    set((state) => ({ CartCarItems: [...state.CartCarItems, item] })),
  clearCartCar: () => set({ CartCarItems: [] }),

  CartItemDonate: [],
  addToCartItemDonate: (item) =>
    set((state) => {
      const exists = state.CartItemDonate.find((i) => i.item === item.item);
      if (exists) {
        return {
          CartItemDonate: state.CartItemDonate.map((i) =>
            i.item === item.item
              ? { ...i, amount: Math.min(i.amount + item.amount, i.limit) }
              : i
          ),
        };
      }
      return { CartItemDonate: [...state.CartItemDonate, item] };
    }),
  clearCartItemDonate: () => set({ CartItemDonate: [] }),
  removeFromCartItemDonate: (itemName) =>
    set((state) => ({
      CartItemDonate: state.CartItemDonate.filter((i) => i.item !== itemName),
    })),
  updateItemAmount: (itemName, newAmount) =>
    set((state) => ({
      CartItemDonate: state.CartItemDonate.map((i) =>
        i.item === itemName ? { ...i, amount: Math.min(newAmount, i.limit) } : i
      ),
    })),

  upgarageData: { inventory: {}, upgrade: {}, curitem: {}, maxslot: 0 },
  setUpgarageData: (data) => set({ upgarageData: data }),
}));

export default useMainStore;
