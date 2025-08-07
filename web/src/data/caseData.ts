// Interface cho dữ liệu hòm quay
export interface CaseItem {
  item: string;
  label: string;
  img: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  chance: number;
}

export interface CaseData {
  id: number;
  title: string;
  price: number;
  img: string;
  items: CaseItem[];
}

// Dữ liệu mẫu cho development (sẽ được thay thế bởi dữ liệu từ server)
export const MOCK_CASE_DATA: CaseData[] = [
  {
    id: 1,
    title: "HÒM SÚNG CLASSIC",
    price: 50000,
    img: "https://cdn.cloudflare.steamstatic.com/apps/csgo/images/case/case_icon_community01.png",
    items: [
      {
        item: "weapon_ak47",
        label: "AK-47 | Redline",
        img: "https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_ak47_cu_ak47_cobra_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png",
        rarity: "rare",
        chance: 50,
      },
      {
        item: "weapon_m4a1",
        label: "M4A4 | Howl",
        img: "https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_m4a1_cu_m4_howling_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png",
        rarity: "legendary",
        chance: 30,
      },
      {
        item: "weapon_awp",
        label: "AWP | Dragon Lore",
        img: "https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_awp_cu_awp_dragon_tattoo_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png",
        rarity: "epic",
        chance: 20,
      },
    ],
  },
  {
    id: 2,
    title: "HÒM DAO HIẾM",
    price: 100000,
    img: "https://cdn.cloudflare.steamstatic.com/apps/csgo/images/case/case_icon_community02.png",
    items: [
      {
        item: "weapon_knife_karambit",
        label: "Karambit | Fade",
        img: "https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_knife_karambit_aa_fade_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png",
        rarity: "legendary",
        chance: 40,
      },
      {
        item: "weapon_knife_butterfly",
        label: "Butterfly Knife | Tiger Tooth",
        img: "https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_knife_butterfly_an_tiger_orange_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png",
        rarity: "epic",
        chance: 35,
      },
      {
        item: "weapon_knife_bayonet",
        label: "Bayonet | Doppler",
        img: "https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_bayonet_am_marble_fade_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png",
        rarity: "rare",
        chance: 25,
      },
    ],
  },
];
