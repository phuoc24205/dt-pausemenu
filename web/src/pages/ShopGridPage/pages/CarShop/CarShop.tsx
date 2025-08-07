import { useState, useEffect } from "react";
import styles from "./CarShop.module.css";
import ProductCard from "../../components/ProductCard";
import Card from "../../../../components/Card/Card";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import Modal from "../../../../components/Modal/Modal";
import moneyIcon from "../../../../assets/price.png";
import carImage from "../../../../assets/car.png";
import { fetchNui } from "../../../../utils/fetchNui";

interface Car {
  name: string;
  model: string;
  price: number;
  img: string;
  category: string;
  description?: string;
}

interface CarShopData {
  featured: Car;
  vehicles: Car[];
}

interface ApiResponse {
  status: string;
  data?: CarShopData;
}

interface BuyCarResponse {
  status: string;
  message: string;
}

const CarShop = () => {
  const [carShopData, setCarShopData] = useState<CarShopData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [resultMessage, setResultMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const loadCarShopData = async () => {
      try {
        const response = (await fetchNui("getCarShopData", {})) as ApiResponse;
        if (response && response.data) {
          setCarShopData(response.data);
        }
      } catch (error) {
        console.error("Failed to load car shop data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCarShopData();
  }, []);

  const handleBuyCar = (car: Car) => {
    setSelectedCar(car);
    setShowConfirmModal(true);
  };

  const handleConfirmPurchase = async () => {
    if (!selectedCar) return;

    try {
      const response = (await fetchNui("buyCar", {
        model: selectedCar.model,
        name: selectedCar.name,
        price: selectedCar.price,
      })) as BuyCarResponse;

      setResultMessage(response.message);
      setIsSuccess(response.status === "success");
      setShowResultModal(true);
    } catch (error) {
      console.error("Failed to buy car:", error);
      setResultMessage("Có lỗi xảy ra khi mua xe");
      setIsSuccess(false);
      setShowResultModal(true);
    }
  };

  const handleCloseConfirmModal = () => {
    setShowConfirmModal(false);
    setSelectedCar(null);
  };

  const handleCloseResultModal = () => {
    setShowResultModal(false);
    setResultMessage("");
    setIsSuccess(false);
  };

  if (loading) {
    return <div className={styles.container}>Đang tải...</div>;
  }

  if (!carShopData) {
    return <div className={styles.container}>Không thể tải dữ liệu</div>;
  }

  const { featured, vehicles } = carShopData;

  return (
    <div className={styles.container}>
      <div className={styles.topRow}>
        <Card className={styles.leftCard}>
          <img
            src={featured.img || carImage}
            alt="Car"
            className={styles.carImage}
          />
        </Card>
        <div className={styles.rightInfo}>
          <div className={styles.titlePriceRow}>
            <span className={styles.carTitle}>{featured.name}</span>
            <span className={styles.priceWrap}>
              {featured.price.toLocaleString()}
              <img src={moneyIcon} alt="Money Icon" />
            </span>
          </div>
          <div className={styles.carDesc}>
            {featured.description ||
              "Siêu xe với động cơ mạnh mẽ, thiết kế thể thao sang trọng, trải nghiệm đỉnh cao cho mọi tay lái."}
          </div>
          <div className={styles.buyButtonWrap}>
            <CustomButton
              text="MUA NGAY"
              size="small"
              onClick={() => handleBuyCar(featured)}
            />
          </div>
        </div>
      </div>
      <div className={styles.bottomRow}>
        <div className={styles.productGrid}>
          {vehicles.map((car, idx) => (
            <ProductCard
              key={idx}
              title={car.name}
              price={car.price}
              img={car.img || carImage}
              moneyIcon={moneyIcon}
              onClick={() => handleBuyCar(car)}
            />
          ))}
        </div>
      </div>

      {/* Modal xác nhận mua xe */}
      <Modal
        isOpen={showConfirmModal}
        onClose={handleCloseConfirmModal}
        title="Xác nhận mua xe"
        onConfirm={handleConfirmPurchase}
        onCancel={handleCloseConfirmModal}
        confirmText="Mua ngay"
        cancelText="Hủy bỏ"
      >
        {selectedCar && (
          <div>
            <p className={styles.modalCarName}>{selectedCar.name}</p>
            <img src={selectedCar.img || carImage} alt={selectedCar.name} />
          </div>
        )}
      </Modal>

      {/* Modal kết quả mua xe */}
      <Modal
        isOpen={showResultModal}
        onClose={handleCloseResultModal}
        title={isSuccess ? "Mua xe thành công" : "Mua xe thất bại"}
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

export default CarShop;
