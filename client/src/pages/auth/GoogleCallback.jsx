import React, { useEffect, useContext } from "react";
import { Context } from "../../main";
import { useNavigate } from "react-router-dom";

const GoogleCallback = () => {
  const { store } = useContext(Context);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const params = new URLSearchParams(window.location.search);
      const accessToken = params.get("accessToken");

      if (accessToken) {
        localStorage.setItem("token", accessToken);
      }

      await store.checkAuth();

      if (store.isAuth) {
        navigate("/");
      } else {
        navigate("/login");
      }
    };
    checkAuth();
  }, [store, navigate]);

  return (
    <>
      <p>Loading...</p>
    </>
  );
};

export default GoogleCallback;
