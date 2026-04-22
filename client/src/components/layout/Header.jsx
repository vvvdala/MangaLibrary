import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Context } from "../../main";
import { observer } from "mobx-react-lite";
import logo from "../../assets/logo.png";
import styles from "./Header.module.css";

const Header = observer(function Header() {
  const navigate = useNavigate();
  const { store } = useContext(Context);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavigate = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <>
      <header className={styles.header}>
        <img className={styles.logo} onClick={() => handleNavigate("/")} src={logo} alt="logo" />
        {store.isAuth ? (
          <div className={styles.avatarWrapper} ref={dropdownRef}>
            <img
              className={styles.avatar}
              onClick={() => setIsOpen((prev) => !prev)}
              src={store.user.avatar}
              alt="user avatar"
            />
            {isOpen && (
              <div className={styles.dropdown} ref={dropdownRef}>
                <p onClick={() => handleNavigate("/profile")}>Profile</p>
                <p onClick={() => handleNavigate("/translator-teams")}>
                  My Teams
                </p>
                <p onClick={() => handleNavigate("/manga/create")}>
                  Create Manga
                </p>
                {store.user.role === "admin" && (
                  <p
                    className={styles.danger}
                    onClick={() => handleNavigate("/admin-panel")}
                  >
                    Requests
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <button
            className={styles.loginBtn}
            onClick={() => handleNavigate("/login")}
          >
            Log in
          </button>
        )}
      </header>
    </>
  );
});

export default Header;
