import styles from "./ShopGridPage.module.css";
import Card from "../../components/Card/Card";
import CustomButton from "../../components/CustomButton/CustomButton";
import carPlaceholder from "../../assets/car.png";
import { useState, useEffect } from "react";
import { fetchNui } from "../../utils/fetchNui";

interface Product {
  title?: string;
  desc?: string;
  enabled?: boolean;
  reason?: string;
  type?: string;
  img?: string;
}

interface ShopGridProps {
  onNavigate: (shopType: string) => void;
}

const ShopGrid: React.FC<ShopGridProps> = ({ onNavigate }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Lấy dữ liệu shop grid products từ client
    fetchNui<{ status: string; data: Product[] }>("getShopGridProducts")
      .then((response) => {
        if (response.status === "ok") {
          setProducts(response.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching shop grid products:", error);
        // Fallback data
        setProducts([
          {
            title: "Cửa hàng vật phẩm",
            desc: "Vật phẩm hàng hiệu",
            type: "ItemsShop",
            img: "/img/shop.png",
            enabled: true,
          },
          {
            title: "Cửa hàng xe",
            desc: "Xế hộp xịn",
            type: "CarsShop",
            img: "/img/car.png",
            enabled: true,
          },
          {
            enabled: false,
            reason: "TÍNH NĂNG ĐANG BẢO TRÌ",
          },
        ]);
      });
  }, []);

  return (
    <div className={styles.productGrid}>
      {products.map((item, idx) => (
        <Card key={idx} className={!item.enabled ? styles.disabledCard : ""}>
          {!item.enabled ? (
            <>
              <div className={styles.disabledOverlay}>
                <p className={styles.disabledReason}>{item.reason}</p>
              </div>
              <p className={styles.cardDesc}>Tính năng</p>
              <h2 className={styles.cardTitle}>Đang bảo trì</h2>
            </>
          ) : (
            <>
              <p className={styles.cardDesc}>{item.desc}</p>
              <h2 className={styles.cardTitle}>{item.title}</h2>
              <img
                className={styles.productImage}
                src={item.img || carPlaceholder}
                alt={item.title || "Product"}
              />
              <div className={styles.productAction}>
                <CustomButton
                  text="Đi đến"
                  size="small"
                  onClick={() => onNavigate(item.type || "Unknown")}
                />
              </div>
            </>
          )}
        </Card>
      ))}
    </div>
  );
};

export default ShopGrid;
