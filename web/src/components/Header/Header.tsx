import logo from "../../assets/logo.png";
import HeaderMenu from "./HeaderMenu";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header-logo">
        <img src={logo} alt="Logo" />
      </div>
      <HeaderMenu />
    </div>
  );
};

export default Header;
