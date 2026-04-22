import React, { useState, useContext } from "react";
import { Context } from "../../main";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import styles from "./LoginForm.module.css";
import authBg from "../../assets/auth-bg.jpg";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [activeBtn, setActiveBtn] = useState("login");
  const { store } = useContext(Context);
  const navigate = useNavigate();

  useEffect(() => {
    if (store.isAuth) {
      navigate("/");
    }
  }, [store, store.isAuth, navigate]);

  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <img className={styles.bannerBg} src={authBg} alt="Auth Background" />
      </div>
      <div className={styles.formContainer}>
        <div className={styles.card}>
          <div className={styles.btnContainer}>
            <div
              className={`${styles.slider} ${activeBtn === "register" ? styles.sliderRight : ""}`}
            />
            {["login", "register"].map((btn) => (
              <button
                key={btn}
                className={`${styles.btnToggle} ${activeBtn === btn ? styles.activeBtn : ""}`}
                onClick={() => setActiveBtn(btn)}
              >
                {btn === "login" ? "Log in" : "Register"}
              </button>
            ))}
          </div>
          <div className={styles.content}>
            {activeBtn === "login" && (
              <div className={styles.inputGroup}>
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  type="text"
                  placeholder="Email"
                />
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  type="password"
                  placeholder="Password"
                />
              </div>
            )}
            {activeBtn === "register" && (
              <div className={styles.inputGroup}>
                <input
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  type="text"
                  placeholder="Username"
                />
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  type="text"
                  placeholder="Email"
                />
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  type="password"
                  placeholder="Password"
                />
              </div>
            )}
          </div>
          <button
            className={styles.submitBtn}
            onClick={() => {
              activeBtn === "login"
                ? store.login(email, password)
                : store.registration(email, password, name);
            }}
          >
            {activeBtn === "login" ? "Log in" : "Register"}
          </button>
          <div className={styles.divider}>or</div>

          <button
            className={styles.googleBtn}
            onClick={() => store.loginWithGoogle()}
          >
            <svg className={styles.googleIcon} viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    </div>

    // <div>

    //   <button onClick={() => store.login(email, password)}>
    //     Login
    //   </button>
    //   <button onClick={() => store.registration(email, password, name)}>
    //     Registration
    //   </button>
    //   <button onClick={() => store.loginWithGoogle()}>
    //     Continue with Google
    //   </button>
    // </div>
  );
};

const ObservedLoginForm = observer(LoginForm);
export default ObservedLoginForm;
