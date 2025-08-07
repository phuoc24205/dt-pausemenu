import Card from "../../../components/Card/Card";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  title: string;
  price: number;
  img: string;
  moneyIcon: string;
  onClick?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  title,
  price,
  img,
  moneyIcon,
  onClick,
}) => (
  <Card className={styles.productCard} onClick={onClick}>
    <h2 className={styles.productTitle}>{title}</h2>
    <img src={img} alt={title} className={styles.productImage} />
    <div className={styles.productPrice}>
      {price.toLocaleString()}
      <img src={moneyIcon} alt="Money Icon" />
    </div>
  </Card>
);

export default ProductCard;
