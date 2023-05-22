import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState(null);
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

  const kullanicikaydet=async (user)=>{
   await AsyncStorage.setItem("userbilgi", JSON.stringify(user));
    setUserInfo(user)
  }

  const logout = async () => {
    setIsLoading(true);
    console.log(userInfo);
    try {
      const response = await fetch(`https://webv1.yapisepeti.com.tr/logout`, {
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
        setUserInfo(null);
        await AsyncStorage.removeItem("userbilgi");
        setIsLoading(false);
      }else {
        setIsLoading(false);
        setUserInfo(null);
        await AsyncStorage.removeItem("userbilgi");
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
      setUserInfo(null);
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{ userInfo, isLoading, logout,kullanicikaydet }}
    >
      {children}
    </AuthContext.Provider>
  );
};
