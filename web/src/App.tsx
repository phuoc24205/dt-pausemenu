import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import useUpdateData from "./hooks/useUpdateData";
import useMainStore from "./store/useMainStore";

import { useEscapeKey } from "./utils/menuUtils";
import "./App.css";
import Header from "./components/Header/Header";
import HomePage from "./pages/HomePage/HomePage";
import ShopPage from "./pages/ShopPage/ShopPage";
import ShopGridPage from "./pages/ShopGridPage/ShopGridPage";
import Notify from "./components/misc/Notify";
const App: React.FC = React.memo(() => {
  const {
    openData,
    setOpenData,
    setCoinData,
    setStatusData,
    setShopCoin,
    setShopCar,
    setUpgarageData,
  } = useMainStore();

  // Sử dụng useUpdateData để lắng nghe các event từ client
  useUpdateData({
    openData: setOpenData,
    coinData: setCoinData,
    statusData: setStatusData,
    shopCoin: setShopCoin,
    shopCar: setShopCar,
    upgarageData: setUpgarageData,
  });

  // Xử lý ESC key để đóng menu
  useEscapeKey();

  // Hide UI khi không show
  if (!openData.show) {
    return null;
  }

  return (
    <div className="wrapper">
      <Notify />
      <div className="container">
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/naptien" element={<ShopPage />} />
            <Route path="/shop" element={<ShopGridPage />} />
          </Routes>
        </Router>
      </div>
    </div>
  );
});

export default App;
