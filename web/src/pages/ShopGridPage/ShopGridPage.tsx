import { useState, useEffect } from "react";

import ShopGrid from "./ShopGrid";
import ShopLargeCard from "./ShopLargeCard";
import styles from "./ShopGridPage.module.css";
import ItemsShop from "./pages/ItemsShop/ItemsShop";
import CarShop from "./pages/CarShop/CarShop";
import OpenCasePage from "./pages/OpenCase/OpenCasePage";

const ShopGridPage = () => {
  const [selectedShop, setSelectedShop] = useState<string | null>(null);

  // Listen for custom event to reset selectedShop
  useEffect(() => {
    const handler = () => setSelectedShop(null);
    window.addEventListener("reset-shop-selected", handler);
    return () => window.removeEventListener("reset-shop-selected", handler);
  }, []);

  if (selectedShop) {
    switch (selectedShop) {
      case "ItemsShop":
        return <ItemsShop />;
      case "CarsShop":
        return <CarShop />;
      case "OpenCase":
        return <OpenCasePage />;
    }
  }

  return (
    <div className={styles.shopPage}>
      <ShopGrid onNavigate={setSelectedShop} />
      <ShopLargeCard />
    </div>
  );
};

export default ShopGridPage;
