interface CarInfo {
    Info: string
}

// interface Color {
//     Data: string;
//     Color: string;
// }

interface CarData {
    SubInfo: string;
    CarInfo: { [key: string]: CarInfo };
    // Color:   { [key: string]: Color };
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
