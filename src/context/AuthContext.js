import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [splashLoading, setSplashLoading] = useState(false);
  const [smscontrol, setSmscontrol] = useState(false);

  const login = async (kullaniciadi, password) => {
    console.log(kullaniciadi);
    console.log(password);
    setIsLoading(true);
    try {
      const response = await fetch(`http://193.31.116.20/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: kullaniciadi,
          password: password,
        }),
      });

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);

      if (result.error === false) {
        setUserInfo(result);
        setIsLoading(false);
        AsyncStorage.setItem("userbilgi", JSON.stringify(result));
        setSmscontrol(true);
      } else {
        setIsLoading(false);
        setSmscontrol(false);
      }
    } catch (error) {
      console.log("login  " + error);
      setIsLoading(false);
      setSmscontrol(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    console.log("logout çalıştı");
    try {
      const response = await fetch(`http://193.31.116.20/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          customer_id: userInfo.customer_id,
          token: userInfo.token,
        }),
      });

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);

      if (result.error === false) {
        setUserInfo([]);
        await AsyncStorage.removeItem("userbilgi");
        setIsLoading(false);
      }
    } catch (error) {
      console.log("logout  " + error);
      setIsLoading(false);
    }
  };

  const isLoggedIn = async () => {
    try {
      setSplashLoading(true);

      let userInfo = await AsyncStorage.getItem("userbilgi");
      userInfo = JSON.parse(userInfo);
      // let userInfo = [];
      if (userInfo) {
        setUserInfo(userInfo);
      }

      setSplashLoading(false);
    } catch (e) {
      setSplashLoading(false);
      console.log(`is logged in error ${e}`);
    }
  };

  useEffect(() => {
    isLoggedIn();

    return () => {
      setUserInfo([]);
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{ userInfo, isLoading, login, smscontrol, setSmscontrol, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
