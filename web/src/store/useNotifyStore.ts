import { create } from 'zustand';
import playSound from '../utils/playSound';

export type NotifyType = 'success' | 'info' | 'warning' | 'error';

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: NotifyType;
  icon: string;
  isExiting?: boolean;
  duration?: number; 
}

interface NotifyStore {
  notifications: Notification[];
  addNotification: (
    data: Omit<Notification, 'id' | 'isExiting'> & { duration?: number }
  ) => void;
}

let idCounter = 0;

const useNotifyStore = create<NotifyStore>((set) => ({
  notifications: [],
  addNotification: (data) => {
    const id = ++idCounter;
    const duration = data.duration ?? 3000; 
    const newNotify: Notification = { id, ...data };
    playSound('./sound/notify.mp3', 0.7)

    set((state) => ({
      notifications: [...state.notifications, newNotify],
    }));

    setTimeout(() => {
      set((state) => ({
        notifications: state.notifications.map((n) =>
          n.id === id ? { ...n, isExiting: true } : n
        ),
      }));
    }, duration - 300);

    setTimeout(() => {
      set((state) => ({
        notifications: state.notifications.filter((n) => n.id !== id),
      }));
    }, duration);
  },
}));

export default useNotifyStore;
