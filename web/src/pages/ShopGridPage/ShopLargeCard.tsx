import styles from "./ShopGridPage.module.css";
import CustomButton from "../../components/CustomButton/CustomButton";
import characterImage from "../../assets/girl.png";
import CardLarge from "../../components/Card/CardLarge";

const ShopLargeCard: React.FC = () => (
  <CardLarge className={styles.cardLarge}>
    <p className={styles.qrDesc}>THẺ THÀNH TỰU</p>
    <h2 className={styles.qrTitle}>SEASON 1</h2>
    <div className={styles.qrExpire}>BATTLEPASS</div>
    <div className={styles.achievementImageWrap}>
      <img
        className={styles.qrImage}
        src={characterImage}
        alt="characterImage"
      />
      <div className={styles.achievementAction}>
        <CustomButton text="ĐI ĐẾN" size="small" />
      </div>
    </div>
  </CardLarge>
);

export default ShopLargeCard;
