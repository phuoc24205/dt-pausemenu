import { ReactNode } from "react";
import styles from "./CardLarge.module.css";

interface CardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  alignItems?: "start" | "center";
  justifyContent?: "start" | "center";
  onClick?: () => void;
}

const CardLarge = ({
  children,
  className,
  contentClassName,
  alignItems = "center",
  justifyContent = "center",
  onClick,
}: CardProps) => {
  const flexAlign = alignItems === "start" ? "flex-start" : "center";
  const flexJustify = justifyContent === "start" ? "flex-start" : "center";
  return (
    <div
      className={`${styles.cardLarge}${className ? ` ${className}` : ""}`}
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      {/* Background image qua CSS module */}
      <div
        className={`${styles.cardLargeContent}${
          contentClassName ? ` ${contentClassName}` : ""
        }`}
        style={{
          alignItems: flexAlign,
          justifyContent: flexJustify,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default CardLarge;
