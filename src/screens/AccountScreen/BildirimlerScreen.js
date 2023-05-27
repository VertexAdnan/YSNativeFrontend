import React, { useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  ScrollView,
  Image,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { AuthContext } from "../../context/AuthContext";

const BildirimlerScreen = () => {
  const { userInfo } = useContext(AuthContext);
  // APİ get tüm bildirimler
  const [notifications, setNotifications] = useState([]);
  const id = userInfo?.customer_id ;
  const viewed = "ANY";

  const getNotifications = async (id) => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/notification?customer_id=${id}&viewed=${viewed}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      setNotifications(result.response);
      console.log(notifications);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getNotifications(id);
  }, [id]);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#ff3d4e"]}
        style={styles.gradient}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
          Bildirimler
        </Text>
      </LinearGradient>
      <ScrollView style={styles.body}>
        {/* <View style={styles.card}>
          <View style={styles.flex}>
            <Image
              source={require("../../assets/icons/account/sorucevap.png")}
              resizeMode="stretch"
              style={{
                width: 40,
                height: 40,
                marginRight: 5,
              }}
            />
            <Text>21 Ocak 2023-23:00 tarihli sorunuz cevaplandı!</Text>
          </View>
          <Text style={{ alignSelf: "flex-end" }}>24.02.2023-12.00</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.flex}>
            <Image
              source={require("../../assets/icons/account/list.png")}
              resizeMode="stretch"
              style={{
                width: 40,
                height: 40,
                marginRight: 5,
              }}
            />
            <Text>
              {" "}
              <Text style={{ color: "#006a80" }}>20232315000125 </Text> numaralı
              siparişiniz{" "}
              <Text style={{ color: "#006a80" }}>işleme alındın!</Text>
            </Text>
          </View>
          <Text style={{ alignSelf: "flex-end" }}>24.02.2023-12.00</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.flex}>
            <Image
              source={require("../../assets/icons/account/list.png")}
              resizeMode="stretch"
              style={{
                width: 40,
                height: 40,
                marginRight: 5,
              }}
            />
            <Text>
              {" "}
              <Text style={{ color: "#006a80" }}>20232315000125 </Text> numaralı
              siparişiniz{" "}
              <Text style={{ color: "#006a80" }}>kargaya verildi!</Text>
            </Text>
          </View>
          <Text style={{ alignSelf: "flex-end" }}>24.02.2023-12.00</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.flex}>
            <Image
              source={require("../../assets/icons/account/list.png")}
              resizeMode="stretch"
              style={{
                width: 40,
                height: 40,
                marginRight: 5,
              }}
            />
            <Text>
              {" "}
              <Text style={{ color: "#006a80" }}>20232315000125 </Text> numaralı
              siparişiniz{" "}
              <Text style={{ color: "#006a80" }}>iptal edildi!</Text>
            </Text>
          </View>
          <Text style={{ alignSelf: "flex-end" }}>24.02.2023-12.00</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.flex}>
            <Image
              source={require("../../assets/icons/account/list.png")}
              resizeMode="stretch"
              style={{
                width: 40,
                height: 40,
                marginRight: 5,
              }}
            />
            <Text>
              {" "}
              <Text style={{ color: "#006a80" }}>20232315000125 </Text> numaralı
              siparişiniz{" "}
              <Text style={{ color: "#006a80" }}>iadesi onaylandı!</Text>
            </Text>
          </View>
          <Text style={{ alignSelf: "flex-end" }}>24.02.2023-12.00</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.flex}>
            <Image
              source={require("../../assets/icons/account/sorucevap.png")}
              resizeMode="stretch"
              style={{
                width: 40,
                height: 40,
                marginRight: 5,
              }}
            />
            <Text>
              {" "}
              <Text style={{ color: "#006a80" }}>20232315000125 </Text> numaralı
              siparişiniz{" "}
              <Text style={{ color: "#006a80" }}>
                ücreti kartınıza iade edildi!
              </Text>
            </Text>
          </View>
          <Text style={{ alignSelf: "flex-end" }}>24.02.2023-12.00</Text>
        </View> */}
        {notifications.map((notification) => {
          if (notification.type === "default") {
            // sipariş bildirimi
            return (
              <View style={styles.card} key={notification.notify_id}>
                <View style={styles.flex}>
                  <Image
                    source={require("../../assets/icons/account/list.png")}
                    resizeMode="stretch"
                    style={{
                      width: 40,
                      height: 40,
                      marginRight: 5,
                    }}
                  />
                  <Text>
                    {" "}
                    <Text
                      style={{
                        color: notification.viewed == "1" ? null : "#006a80",
                      }}
                    >
                      {notification.notify_id}{" "}
                    </Text>{" "}
                    numaralı siparişiniz{" "}
                    <Text
                      style={{
                        color: notification.viewed == "1" ? null : "#006a80",
                      }}
                    >
                      {notification.notify}
                    </Text>
                  </Text>
                </View>
                <Text style={{ alignSelf: "flex-end" }}>
                  {notification.date_added}
                </Text>
              </View>
            );
          } else if (notification.type !== 'default') {
            //soru cevap bildirimi
            return (
              <View style={styles.card} key={notification.notify_id}>
                <View style={styles.flex}>
                  <Image
                    source={require("../../assets/icons/account/sorucevap.png")}
                    resizeMode="stretch"
                    style={{
                      width: 40,
                      height: 40,
                      marginRight: 5,
                    }}
                  />
                    <Text>
                    {" "}
                    <Text
                      style={{
                        color: notification.viewed == "1" ? null : "#006a80",
                      }}
                    >
                      {notification.date_added}{" "}
                    </Text>{" "}
                    tarihli sorunuz{" "}
                    <Text
                      style={{
                        color: notification.viewed == "1" ? null : "#006a80",
                      }}
                    >
                      {notification.notify}
                    </Text>
                  </Text>
                  {/* <Text>{notification.date_added} tarihli sorunuz {notification.notify}</Text> */}
                </View>
                <Text style={{ alignSelf: "flex-end" }}>{notification.date_added}</Text>
              </View>
            );
          }
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  gradient: {
    width: "100%",
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
  },
  body: {
    flex: 1,
    marginBottom: 10,
    padding: 10,
  },
  card: {
    borderWidth: 1,
    borderColor: "lightgrey",
    width: "100%",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  flex: {
    flexDirection: "row",
    alignItems: "center",
    width: "90%",
  },
});

export default BildirimlerScreen;
