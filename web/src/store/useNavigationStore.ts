import { create } from "zustand";

interface NavigationState {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const useNavigationStore = create<NavigationState>((set) => ({
  currentPage: "home",
  setCurrentPage: (page: string) => set({ currentPage: page }),
}));

export default useNavigationStore;
