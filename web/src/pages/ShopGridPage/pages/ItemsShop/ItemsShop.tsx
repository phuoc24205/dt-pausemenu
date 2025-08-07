import { useState, useEffect } from "react";
import styles from "./ItemsShop.module.css";
import ProductCard from "../../components/ProductCard";
import Card from "../../../../components/Card/Card";
import Modal from "../../../../components/Modal/Modal";
import moneyIcon from "../../../../assets/price.png";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import itemsImage from "../../../../assets/lockpick1.png";
import { fetchNui } from "../../../../utils/fetchNui";

interface ShopItem {
  item: string;
  label: string;
  price: number;
  img?: string;
  description?: string;
}

interface ItemsShopData {
  features: ShopItem;
  items: ShopItem[];
  refreshTime: number;
  previewTime: number;
}

interface ApiResponse {
  status: string;
  data: ItemsShopData;
}

interface BuyItemResponse {
  status: string;
  message: string;
}
const ItemsShop = () => {
  const [shopData, setShopData] = useState<ItemsShopData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);
  const [resultMessage, setResultMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const loadShopData = async () => {
      try {
        const response = (await fetchNui(
          "getItemsShopData",
          {}
        )) as ApiResponse;
        if (response && response.data) {
          setShopData(response.data);
        }
      } catch (error) {
        console.error("Failed to load items shop data:", error);
        // Fallback data nếu không load được
        setShopData({
          features: {
            item: "summer_package",
            label: "GÓI VẬT PHẨM MÙA HÈ",
            price: 500,
            img: "/img/balo.png",
          },
          items: [],
          refreshTime: 600,
          previewTime: 20,
        });
      } finally {
        setLoading(false);
      }
    };

    loadShopData();
  }, []);

  const handleBuyItem = (item: ShopItem) => {
    setSelectedItem(item);
    setShowConfirmModal(true);
  };

  const handleConfirmPurchase = async () => {
    if (!selectedItem) return;

    try {
      // Gọi xuống client để xử lý mua item (sử dụng event riêng)
      const response = (await fetchNui("buyItemsShopItem", {
        item: selectedItem,
        quantity: 1,
      })) as BuyItemResponse;

      // Hiển thị kết quả từ client/server
      setResultMessage(response.message || "Mua thành công");
      setIsSuccess(response.status === "success");
      setShowResultModal(true);
    } catch (error) {
      console.error("Failed to buy item:", error);
      setResultMessage("Có lỗi xảy ra khi gọi xuống client");
      setIsSuccess(false);
      setShowResultModal(true);
    }
  };

  const handleCloseConfirmModal = () => {
    setShowConfirmModal(false);
    setSelectedItem(null);
  };

  const handleCloseResultModal = () => {
    setShowResultModal(false);
    setResultMessage("");
    setIsSuccess(false);
  };

  if (loading) {
    return <div className={styles.container}>Đang tải...</div>;
  }

  if (!shopData) {
    return <div className={styles.container}>Không thể tải dữ liệu</div>;
  }
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <Card
          contentClassName={styles.cardContentStart}
          justifyContent="start"
          alignItems="start"
        >
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>{shopData.features.label}</h2>
            <div className={styles.priceWrap}>
              <h2 className={styles.price}>{shopData.features.price}</h2>
              <img src={moneyIcon} alt="Money Icon" />
            </div>
          </div>
          <p className={styles.cardExpiration}>Hết hạn sau : 20:00:00</p>
          <div className={styles.cardButton}>
            <CustomButton
              text="MUA NGAY"
              size="small"
              onClick={() => handleBuyItem(shopData.features)}
            />
          </div>
        </Card>
      </div>
      <div>
        <h2 className={styles.refreshTitle}>LÀM MỚI CỬA HÀNG SAU</h2>
        <p className={styles.refreshTime}>10:00:00</p>
        <div className={styles.cardAccessoryRow}>
          {shopData.items.map((item, idx) => (
            <ProductCard
              key={idx}
              title={item.label}
              price={item.price}
              img={item.img || itemsImage}
              moneyIcon={moneyIcon}
              onClick={() => handleBuyItem(item)}
            />
          ))}
        </div>
      </div>

      {/* Modal xác nhận mua item */}
      <Modal
        isOpen={showConfirmModal}
        onClose={handleCloseConfirmModal}
        title="Xác nhận mua vật phẩm"
        onConfirm={handleConfirmPurchase}
        onCancel={handleCloseConfirmModal}
        confirmText="Mua ngay"
        cancelText="Hủy bỏ"
      >
        {selectedItem && (
          <div>
            <p>{selectedItem.label}</p>
            <img
              src={selectedItem.img || itemsImage}
              alt={selectedItem.label}
            />
          </div>
        )}
      </Modal>

      {/* Modal kết quả mua item */}
      <Modal
        isOpen={showResultModal}
        onClose={handleCloseResultModal}
        title={isSuccess ? "Mua thành công" : "Mua thất bại"}
        showButtons={false}
      >
        <p>{resultMessage}</p>
        <div style={{ marginTop: "20px" }}>
          <button
            className={isSuccess ? styles.successBtn : styles.errorBtn}
            onClick={handleCloseResultModal}
          >
            Đóng
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ItemsShop;
