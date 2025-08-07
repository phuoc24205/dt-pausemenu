import React from "react";
import styles from "./Modal.module.css";
import modalBg from "../../assets/modal-bg.png";
import btnConfirmBg from "../../assets/button-white.png";
import btnCancelBg from "../../assets/button-x.png";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
  showButtons?: boolean;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  onConfirm,
  onCancel,
  confirmText = "Đồng ý",
  showButtons = true,
}) => {
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm?.();
    onClose();
  };

  const handleCancel = () => {
    onCancel?.();
    onClose();
  };

  return (
    <div
      className={styles.modal}
      style={{
        backgroundImage: `url(${modalBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className={styles.cancelBtn}
        onClick={handleCancel}
        style={{
          backgroundImage: `url(${btnCancelBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          color: "white",
          fontWeight: "bold",
          border: "none",
          outline: "none",
        }}
      ></div>
      <div className={styles.modalContent}>
        <h3 className={styles.modalTitle}>{title}</h3>
        <div className={styles.modalBody}>{children}</div>
        {showButtons && (
          <div className={styles.modalButtons}>
            <button
              className={styles.confirmBtn}
              onClick={handleConfirm}
              style={{
                backgroundImage: `url(${btnConfirmBg})`,
                backgroundSize: "contain",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                color: "white",
                fontWeight: "bold",
                border: "none",
                outline: "none",
              }}
            >
              {confirmText}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
