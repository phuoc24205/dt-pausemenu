import { ReactNode } from "react";
import "./Card.css";
import cardBg from "../../assets/card.svg";

interface CardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  alignItems?: "start" | "center";
  justifyContent?: "start" | "center";
  onClick?: () => void;
}

const Card = ({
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
      className={`gradient-card${className ? ` ${className}` : ""}`}
      onClick={onClick}
      style={{
        cursor: onClick ? "pointer" : "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background SVG từ file ngoài (PNG hoặc SVG) */}
      <img
        src={cardBg}
        alt="Card background"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
          pointerEvents: "none",
        }}
        draggable={false}
      />
      <div
        className={`card-content${
          contentClassName ? ` ${contentClassName}` : ""
        }`}
        style={{
          alignItems: flexAlign,
          justifyContent: flexJustify,
          position: "relative",
          zIndex: 1,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Card;
