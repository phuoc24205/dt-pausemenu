import styles from "./CustomButton.module.css";
import buttonLarge from "../../assets/button-large.png";
import buttonSmall from "../../assets/button-small.png";

interface CustomButtonProps {
  text: string;
  size?: "small" | "large";
  className?: string;
  onClick?: () => void;
  alignItems?: "flex-start" | "center";
  justifyContent?: "flex-start" | "center";
}

const CustomButton = ({
  text,
  size = "large",
  className = "",
  onClick,
  alignItems = "center",
  justifyContent = "center",
}: CustomButtonProps) => {
  return (
    <button
      className={`${styles.customButton} ${styles[size]} ${className}`}
      style={{
        backgroundImage: `url(${size === "large" ? buttonLarge : buttonSmall})`,
        alignItems,
        justifyContent,
        display: "flex",
      }}
      onClick={onClick}
    >
      <span className={styles.buttonText}>{text}</span>
    </button>
  );
};

export default CustomButton;
