import styles from "./ShopPage.module.css";
import useNotifyStore from "../../store/useNotifyStore";
import qrCode from "../../assets/qr.png";
import Card from "../../components/Card/Card";
import CustomButton from "../../components/CustomButton/CustomButton";
import { useState, useEffect } from "react";
import { fetchNui } from "../../utils/fetchNui";
import CardLarge from "../../components/Card/CardLarge";

interface ShopItem {
  item: string;
  label: string;
  desc: string;
  price: number;
  limit: number;
  features: string[];
  review: boolean;
  citizen: boolean;
}

interface PurchaseState {
  selectedItem: ShopItem | null;
  showQR: boolean;
  countdown: number;
  qrContent: string;
  qrUrl: string;
  price: number;
  isLoading: boolean;
}

interface QRConfig {
  enabled: boolean;
  countdown: number;
  defaultPrice: number;
  loadingText: string;
  generateRandomCode: boolean;
}

const ShopPage = () => {
  const [shopItems, setShopItems] = useState<ShopItem[]>([]);
  const [purchase, setPurchase] = useState<PurchaseState>({
    selectedItem: null,
    showQR: true, // Luôn hiển thị QR card
    countdown: 0,
    qrContent: "Chọn sản phẩm để thanh toán",
    qrUrl: "",
    price: 500000,
    isLoading: false, // Bắt đầu không loading
  });

  const [qrConfig, setQRConfig] = useState<QRConfig | null>(null);

  useEffect(() => {
    // Lấy QR config từ client
    fetchNui<{ status: string; data: QRConfig }>("getQRConfig")
      .then((response) => {
        if (response.status === "ok") {
          setQRConfig(response.data);
          // Cập nhật QR với dữ liệu mặc định
          setPurchase((prev) => ({
            ...prev,
            price: response.data.defaultPrice,
          }));
        }
      })
      .catch((error) => {
        console.error("Error fetching QR config:", error);
      });
  }, []);

  useEffect(() => {
    // Lấy dữ liệu shop items từ client
    fetchNui<{ status: string; data: ShopItem[]; previewTime: number }>(
      "getShopItems"
    )
      .then((response) => {
        if (response.status === "ok") {
          setShopItems(response.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching shop items:", error);
        // Fallback data
        setShopItems([
          {
            item: "fallback",
            label: "Sản phẩm mẫu",
            desc: "Dữ liệu mẫu",
            price: 100000,
            limit: 10,
            features: ["X1 ITEM"],
            review: false,
            citizen: false,
          },
        ]);
      });
  }, []);

  const notify = useNotifyStore();
  const handleBuyItem = async (item: ShopItem) => {
    // Bắt đầu loading state
    setPurchase((prev) => ({
      ...prev,
      selectedItem: item,
      isLoading: true,
      qrContent: "Đang tạo mã giao dịch...",
      price: item.price,
      countdown: 0,
    }));

    try {
      // Gọi backend để tạo QR code
      const response = await fetchNui<{
        status: string;
        data: {
          transactionCode: string;
          qrUrl: string;
          price: number;
          countdown: number;
        };
      }>("generateQRCode", {
        item: item.item,
        price: item.price,
      });

      if (response.status === "success") {
        // Cập nhật QR với dữ liệu thật
        setPurchase((prev) => ({
          ...prev,
          countdown: response.data.countdown,
          qrContent: response.data.transactionCode,
          qrUrl: response.data.qrUrl,
          price: response.data.price,
          isLoading: false,
        }));

        // Đếm ngược
        const interval = setInterval(() => {
          setPurchase((prev) => {
            if (prev.countdown <= 1) {
              clearInterval(interval);
              return {
                ...prev,
                countdown: 0,
                selectedItem: null,
                qrContent: "Chọn sản phẩm để thanh toán",
                qrUrl: "",
                isLoading: false,
              };
            }
            return { ...prev, countdown: prev.countdown - 1 };
          });
        }, 1000);
      } else {
        setPurchase((prev) => ({
          ...prev,
          isLoading: false,
          qrContent: "Lỗi tạo mã QR",
          selectedItem: null,
        }));
        notify.addNotification({
          type: "error",
          title: "Lỗi",
          message: "Không thể tạo mã QR!",
          icon: "fa-solid fa-circle-exclamation",
        });
      }
    } catch (error) {
      console.error("Error generating QR code:", error);
      setPurchase((prev) => ({
        ...prev,
        isLoading: false,
        qrContent: "Lỗi kết nối",
        selectedItem: null,
      }));
      notify.addNotification({
        type: "error",
        title: "Lỗi",
        message: "Có lỗi xảy ra khi tạo QR code!",
        icon: "fa-solid fa-circle-exclamation",
      });
    }
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString("vi-VN") + "Đ";
  };

  const handleCloseQR = () => {
    setPurchase((prev) => ({
      ...prev,
      selectedItem: null,
      qrContent: "Chọn sản phẩm để thanh toán",
      qrUrl: "",
      countdown: 0,
      isLoading: false,
    }));
  };

  return (
    <div className={styles.shopPage}>
      <div className={styles.productGrid}>
        {shopItems.map((item, idx) => (
          <Card key={idx} onClick={() => handleBuyItem(item)}>
            <p className={styles.cardDesc}>{item.desc}</p>
            <h2 className={styles.cardTitle}>{item.label}</h2>
            {item.features &&
              item.features.map((f, i) => (
                <div className={styles.arrowBox} key={i}>
                  <span className={styles.arrowText}>{f}</span>
                </div>
              ))}
            <p className={styles.cardPrice}>Giá: {formatPrice(item.price)}</p>
          </Card>
        ))}
      </div>

      {/* QR Code Payment - Luôn hiển thị */}
      <CardLarge className={styles.cardLarge}>
        <div
          style={{
            position: "relative",
            filter: purchase.isLoading ? "blur(3px)" : "none",
            opacity: purchase.isLoading ? 0.6 : 1,
            transition: "all 0.3s ease",
          }}
        >
          <p className={styles.qrDesc}>SCAN QR CODE</p>
          <h2 className={styles.qrTitle}>Mã thanh toán</h2>
          <div className={styles.qrExpire}>Hết hạn sau</div>
          <div className={styles.qrTime}>
            {purchase.countdown > 0 ? `${purchase.countdown}s` : "--"}
          </div>
          <div className={styles.qrImageWrap}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
              }}
            >
              <img
                className={styles.qrImage}
                src={purchase.qrUrl || qrCode}
                alt="QR Code"
                style={{ display: "block", margin: "0 auto" }}
              />
            </div>
          </div>
          <div className={styles.qrContent}>NỘI DUNG: {purchase.qrContent}</div>
          <div className={styles.qrAmount}>
            SỐ TIỀN: {formatPrice(purchase.price)}
          </div>
          <CustomButton
            text={
              purchase.isLoading
                ? "ĐANG TẠO QR..."
                : purchase.selectedItem
                ? "KIỂM TRA GIAO DỊCH"
                : "CHỌN SẢN PHẨM"
            }
            size="large"
            onClick={() =>
              !purchase.isLoading && purchase.selectedItem && handleCloseQR()
            }
          />
        </div>

        {/* Loading overlay */}
        {purchase.isLoading && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "rgba(0, 123, 255, 0.8)",
              color: "white",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              zIndex: 10,
            }}
          >
            <div style={{ marginBottom: "10px", fontSize: "24px" }}>🔄</div>
            <div>{qrConfig?.loadingText || "Đang tạo mã QR..."}</div>
          </div>
        )}
      </CardLarge>
    </div>
  );
};

export default ShopPage;
