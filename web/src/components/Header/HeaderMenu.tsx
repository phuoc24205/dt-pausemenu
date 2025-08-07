import { useNavigate, useLocation } from "react-router-dom";
import "./HeaderMenu.css";
import useMainStore from "../../store/useMainStore";

// Custom SVG Icons
const HomeIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9,22 9,12 15,12 15,22" />
  </svg>
);

const ShoppingBagIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" x2="21" y1="6" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const CalendarIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
);

const CreditCardIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
    <line x1="1" x2="23" y1="10" y2="10" />
  </svg>
);

interface MenuItem {
  id: string;
  icon: React.ComponentType<any>;
  label: string;
  path: string;
}

const menuItems: MenuItem[] = [
  { id: "home", icon: HomeIcon, label: "Trang chủ", path: "/home" },
  { id: "shop", icon: ShoppingBagIcon, label: "Cửa hàng", path: "/shop" },
  { id: "checkin", icon: CalendarIcon, label: "Điểm danh", path: "/checkin" },
  { id: "topup", icon: CreditCardIcon, label: "Nạp tiền", path: "/naptien" },
];

const HeaderMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const resetShop = useMainStore((s) => s.resetShop);

  const handleItemClick = (path: string) => {
    if (path === "/shop" && location.pathname === "/shop") {
      resetShop && resetShop();
      window.dispatchEvent(new Event("reset-shop-selected"));
    }
    navigate(path);
  };

  return (
    <div className="header-menu">
      {menuItems.map((item) => {
        const IconComponent = item.icon;
        const isActive = location.pathname === item.path;

        return (
          <div
            key={item.id}
            className={`menu-item ${isActive ? "active" : ""}`}
            onClick={() => handleItemClick(item.path)}
          >
            <div className="menu-icon">
              <IconComponent />
            </div>
            {isActive && <span className="menu-label">{item.label}</span>}
          </div>
        );
      })}
    </div>
  );
};

export default HeaderMenu;
