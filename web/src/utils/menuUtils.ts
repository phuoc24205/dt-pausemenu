import { fetchNui } from "./fetchNui";
import { useEffect } from "react";

// Hàm đóng menu
export const closeMenu = async (): Promise<void> => {
  try {
    await fetchNui("closeMenu", {});
  } catch (error) {
    console.error("Error closing menu:", error);
  }
};

// Hàm xử lý ESC key
export const handleEscapeKey = (callback?: () => void): (() => void) => {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      if (callback) {
        callback();
      } else {
        closeMenu();
      }
    }
  };

  document.addEventListener("keydown", handleKeyDown);

  // Return cleanup function
  return () => {
    document.removeEventListener("keydown", handleKeyDown);
  };
};

// Hook để sử dụng trong React components
export const useEscapeKey = (callback?: () => void) => {
  useEffect(() => {
    const cleanup = handleEscapeKey(callback);
    return cleanup;
  }, [callback]);
};
