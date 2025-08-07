export interface metaData {
  rate: number;
  upgrade: boolean;
}

export interface Item {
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
  inventory: Record<string, Item>;
  upgrade: Record<string, Item>;
  curitem: Record<string, Item>;
  maxslot: number;
}
