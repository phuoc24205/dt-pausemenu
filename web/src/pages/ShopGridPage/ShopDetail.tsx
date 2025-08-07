import React from "react";
import styles from "./ShopGridPage.module.css";
import CustomButton from "../../components/CustomButton/CustomButton";

interface ShopDetailProps {
  shopType: string;
  onBack: () => void;
}

const ShopDetail: React.FC<ShopDetailProps> = ({ shopType, onBack }) => (
  <div className={styles.shopPage}>
    <div className={styles.shopDetailWrap}>
      <h2 className={styles.shopDetailTitle}>{shopType}</h2>
      <p className={styles.shopDetailDesc}>
        Đây là layout chi tiết cho: <b>{shopType}</b>
      </p>
      <CustomButton text="Quay lại" size="small" onClick={onBack} />
    </div>
  </div>
);

export default ShopDetail;
