import React, { useState, useRef, useEffect } from "react";
import useNotifyStore from "../../../../store/useNotifyStore";
import OpenCase from "./OpenCase";
import styles from "./OpenCasePage.module.css";
import ProductCard from "../../components/ProductCard";
import Modal from "../../../../components/Modal/Modal";
import moneyIcon from "../../../../assets/price.png";
import { CaseData, MOCK_CASE_DATA } from "../../../../data/caseData";
import { getCaseData, openCase } from "../../../../utils/caseUtils";

const OpenCasePage: React.FC = () => {
  const [caseData, setCaseData] = useState<CaseData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCase, setSelectedCase] = useState<CaseData | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const openCaseRef = useRef<{ openCaseWithData: (items: any[]) => void }>(
    null
  );

  // Load dữ liệu hòm từ backend khi component mount
  useEffect(() => {
    const loadCaseData = async () => {
      try {
        const data = await getCaseData();
        setCaseData(data);
      } catch (error) {
        console.error("Failed to load case data:", error);
        // Fallback to mock data
        setCaseData(MOCK_CASE_DATA);
      } finally {
        setLoading(false);
      }
    };

    loadCaseData();
  }, []);

  const handleCaseClick = (caseItem: CaseData) => {
    setSelectedCase(caseItem);
    setShowConfirm(true);
  };

  const notify = useNotifyStore();
  const handleConfirmOpen = async () => {
    if (selectedCase && openCaseRef.current) {
      try {
        // Gọi backend để mở hòm
        const response = await openCase(selectedCase.id);

        if (response.status === "success" && response.winItem) {
          // Gọi hàm openCase từ OpenCase component với dữ liệu hòm
          openCaseRef.current.openCaseWithData(selectedCase.items);
          setShowConfirm(false);
        } else {
          // Hiển thị lỗi
          notify.addNotification({
            type: "error",
            title: "Lỗi",
            message: response.message || "Có lỗi xảy ra khi mở hòm!",
            icon: "fa-solid fa-circle-exclamation",
          });
        }
      } catch (error) {
        console.error("Error opening case:", error);
        notify.addNotification({
          type: "error",
          title: "Lỗi",
          message: "Có lỗi xảy ra khi mở hòm!",
          icon: "fa-solid fa-circle-exclamation",
        });
      }
    }
  };

  const handleCancelOpen = () => {
    setShowConfirm(false);
    setSelectedCase(null);
  };

  if (loading) {
    return (
      <div className={styles.openCasePageContainer}>
        <div className={styles.openCaseInner}>
          <h1 className={styles.openCaseTitle}>Đang tải...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.openCasePageContainer}>
      <div className={styles.openCaseInner}>
        <h1 className={styles.openCaseTitle}>HÒM QUAY MAY MẮN</h1>
        <div>
          <OpenCase ref={openCaseRef} />
        </div>
        <div className={styles.bottomRow}>
          <div className={styles.productGrid}>
            {caseData.map((caseItem: CaseData) => (
              <div key={caseItem.id} onClick={() => handleCaseClick(caseItem)}>
                <ProductCard
                  title={caseItem.title}
                  price={caseItem.price}
                  img={caseItem.img}
                  moneyIcon={moneyIcon}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal xác nhận */}
      <Modal
        isOpen={showConfirm}
        onClose={handleCancelOpen}
        title="Xác nhận mở hòm"
        onConfirm={handleConfirmOpen}
        onCancel={handleCancelOpen}
        confirmText="Đồng ý"
        cancelText="Hủy"
      >
        {selectedCase && (
          <p>
            Bạn có muốn mở hòm "<strong>{selectedCase.title}</strong>" với giá{" "}
            <strong>{selectedCase.price.toLocaleString()}đ</strong> không?
          </p>
        )}
      </Modal>
    </div>
  );
};

export default OpenCasePage;
