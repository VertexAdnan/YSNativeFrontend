import React, { useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import MaskInput from "react-native-mask-input";
import { Dropdown } from "react-native-element-dropdown";
import { AuthContext } from "../../context/AuthContext";

const data = [
  { label: "Siparişiniz Alındı", value: "1" },
  { label: "Hazırlanıyor", value: "2" },
  { label: "Kargoya Verildi", value: "3" },
  { label: "Teslim Edildi ", value: "4" },
  { label: "İade Edildi", value: "5" },
  { label: "İptal Ettiklerim", value: "6" },
  { label: "İptal Edilenler", value: "7" },
  { label: "Tümü", value: "8" },
];

//
//  İptal Edilenler Tümü
const BildirimlerScreen = ({ navigation }) => {
  // APİ get tüm bildirimler
  const [notifications, setNotifications] = useState([]);
  const [date, setDate] = useState("");
  const [siparisdurum, setSiparisdurum] = useState("");
  const [list, setList] = useState(null);
  const { userInfo } = useContext(AuthContext);
  // const customer_id = 3356;
  const customer_id = userInfo?.customer_id;
  const viewed = "ANY";

  const getNotifications = async () => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/notification?customer_id=${customer_id}&viewed=${viewed}`,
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
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getNotifications();
  }, []);

  const handleSearch = (text, date) => {
    const originalDate = date;
    const dateParts = originalDate.split("-");
    const newDate = `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;

    const filteredList = notifications?.filter((item) => {
      const searcedText = text.toLowerCase();
      const notifyTitle = item.notify.toLowerCase();
      const datesearch = item.date_added;

      return (
        notifyTitle.indexOf(searcedText) || datesearch.indexOf(newDate) > -1
      );
    });
    if ((text !== "", date !== "")) {
      setList(filteredList);
    } else {
      setList(null);
    }
  };
  useEffect(() => {
    if (date !== "" || siparisdurum !== "") {
      handleSearch(siparisdurum, date);
    } else {
      handleSearch("", "");
    }
  }, [date, siparisdurum]);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#ff3d4e"]}
        style={styles.gradient}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.iconcontainer}
        >
          <Image
            source={require("../../assets/icons/newleft.png")}
            style={styles.newlefticon}
          />
        </TouchableOpacity>
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
          Bildirimler
        </Text>
        <Text></Text>
      </LinearGradient>
      <View style={styles.butongroup}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View style={{ width: "50%", marginRight: 5 }}>
            <View style={styles.boxtwo}>
              <Image
                source={require("../../assets/icons/account/date.png")}
                resizeMode="contain"
                style={{
                  width: 25,
                  height: 25,
                  marginLeft: 5,
                }}
              />
              <MaskInput
                keyboardType="numeric"
                autoCapitalize="characters"
                style={styles.dateinput}
                placeholder="GG/AA/YYYY"
                value={date}
                onChangeText={(masked, unmasked) => {
                  setDate(masked);
                }}
                mask={[
                  /\d/,
                  /\d/,
                  "-",
                  /\d/,
                  /\d/,
                  "-",
                  /\d/,
                  /\d/,
                  /\d/,
                  /\d/,
                ]}
                theme={{
                  colors: { text: "#000" },
                }}
                placeholderTextColor={"grey"}
                autoCorrect={false}
                numberOfLines={1}
              />
            </View>
          </View>
          <View style={{ width: "50%" }}>
            <Dropdown
              style={styles.genderdropdown}
              data={data}
              search={false}
              // maxHeight={200}
              labelField="label"
              valueField="value"
              placeholder="Sipariş Durumu"
              onChange={(item) => setSiparisdurum(item.value)}
              value={siparisdurum}
            />
          </View>
        </View>
      </View>
      <ScrollView style={styles.body}>
        {notifications[0] !== undefined ? (
          list !== null ? (
            list.map((notification) => {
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
                            color:
                              notification.viewed == "1" ? null : "#006a80",
                          }}
                        >
                          {notification.notify_id}{" "}
                        </Text>{" "}
                        numaralı siparişiniz{" "}
                        <Text
                          style={{
                            color:
                              notification.viewed == "1" ? null : "#006a80",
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
              } else if (notification.type !== "default") {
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
                            color:
                              notification.viewed == "1" ? null : "#006a80",
                          }}
                        >
                          {notification.date_added}{" "}
                        </Text>{" "}
                        tarihli sorunuz{" "}
                        <Text
                          style={{
                            color:
                              notification.viewed == "1" ? null : "#006a80",
                          }}
                        >
                          {notification.notify}
                        </Text>
                      </Text>
                      {/* <Text>{notification.date_added} tarihli sorunuz {notification.notify}</Text> */}
                    </View>
                    <Text style={{ alignSelf: "flex-end" }}>
                      {notification.date_added}
                    </Text>
                  </View>
                );
              }
            })
          ) : (
            notifications.map((notification) => {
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
                            color:
                              notification.viewed == "1" ? null : "#006a80",
                          }}
                        >
                          {notification.notify_id}{" "}
                        </Text>{" "}
                        numaralı siparişiniz{" "}
                        <Text
                          style={{
                            color:
                              notification.viewed == "1" ? null : "#006a80",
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
              } else if (notification.type !== "default") {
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
                            color:
                              notification.viewed == "1" ? null : "#006a80",
                          }}
                        >
                          {notification.date_added}{" "}
                        </Text>{" "}
                        tarihli sorunuz{" "}
                        <Text
                          style={{
                            color:
                              notification.viewed == "1" ? null : "#006a80",
                          }}
                        >
                          {notification.notify}
                        </Text>
                      </Text>
                      {/* <Text>{notification.date_added} tarihli sorunuz {notification.notify}</Text> */}
                    </View>
                    <Text style={{ alignSelf: "flex-end" }}>
                      {notification.date_added}
                    </Text>
                  </View>
                );
              }
            })
          )
        ) : (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              height: 500,
            }}
          >
            <Image
              style={{ width: 50, height: 50 }}
              source={require("../../assets/icons/no_data.png")}
              resizeMode="stretch"
            />
          </View>
        )}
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
    justifyContent: "space-between",
    padding: 10,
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
  iconcontainer: {
    borderWidth: 2,
    borderColor: "#fff",
    borderRadius: 35,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    width: 30,
    height: 30,
    alignSelf: "center",
  },
  newlefticon: {
    tintColor: "#fff",
    width: 20,
    height: 20,
  },
  boxtwo: {
    backgroundColor: "#fff",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "lightgrey",
  },
  dateinput: {
    padding: 13,
    height: 45,
  },
  genderdropdown: {
    height: 45,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: "lightgrey",
  },
  butongroup: {
    margin: 10,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    borderRadius: 10,
    elevation: 8,
  },
});

export default BildirimlerScreen;
