/* eslint-disable react-native/no-inline-styles */
import React, { useContext, useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  Modal,
  Pressable,
  Text,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../../context/AuthContext";
import LinearGradient from "react-native-linear-gradient";

const Header = () => {
  const navigation = useNavigation();
  const [notificate, setNotificate] = useState([]);
  const [modalvisible, setModalvisible] = useState(false);
  const [text, setText] = useState("");

  const { userInfo } = useContext(AuthContext);

  const notification = async () => {
    // ${userInfo?.customer_id}
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/notification?customer_id=${userInfo?.customer_id}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      const result = await response.json();
      // console.log(result);
      if (result) {
        setNotificate(result.response);
      } else {
        setNotificate([]);
      }
    } catch (error) {
      console.log("notification " + error);
    }
  };

  useEffect(() => {
    notification();
  }, []);
  useEffect(() => {
    if (text !== "") {
      navigation.navigate("Ara");
      setText("");
    }
  }, [text]);

  return (
    <View style={styles.card}>
      <View style={styles.boxone}>
        <Image
          source={require("../../assets/icons/musteripaneli/ys_logo.png")}
          resizeMode="contain"
          style={{
            width: 120,
            height: 60,
          }}
        />
        <View style={styles.boxoneright}>
          {/* <Image
            source={require("../../assets/icons/home/images.png")}
            resizeMode="contain"
            style={{
              width: 30,
              height: 30,
              marginRight: 15,
            }}
          /> */}
          {notificate[0] !== undefined ? (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("Home", {
                  screen: "BildirimlerScreen",
                })
              }
              // onPress={() => setModalvisible(!modalvisible)}
            >
              <Image
                source={require("../../assets/icons/notificate.png")}
                resizeMode="contain"
                style={{
                  width: 30,
                  height: 30,
                  marginRight: 15,
                }}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity>
              <Image
                source={require("../../assets/icons/home/notification-bell.png")}
                resizeMode="contain"
                style={{
                  width: 30,
                  height: 30,
                  marginRight: 15,
                }}
              />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={() =>
              !userInfo
                ? navigation.navigate("Login", {
                    page: "Home",
                  })
                : navigation.navigate("Account")
            }
          >
            <Image
              source={require("../../assets/icons/home/account.png")}
              resizeMode="contain"
              style={{
                width: 30,
                height: 30,
              }}
            />
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity
        style={styles.boxtwo}
        onPress={() => {
          navigation.navigate("Ara");
        }}
      >
        <Image
          source={require("../../assets/icons/home/search.png")}
          resizeMode="contain"
          style={{
            width: 30,
            height: 30,
          }}
        />
        <TextInput
          style={styles.input}
          placeholder="Ürün,kategori veya mağaza ara"
          autoCapitalize="characters"
          placeholderTextColor={"grey"}
          numberOfLines={1}
          onChangeText={(text) => setText(text)}
          value={text}
        />
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalvisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModalvisible(!modalvisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {notificate &&
              notificate?.map((item, index) => (
                <Text style={styles.modalText}>{item.notify}</Text>
              ))}

            <LinearGradient
              colors={["#fda13d", "#ff3d4e"]}
              style={styles.buttongradient}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
            >
              <Pressable onPress={() => setModalvisible(!modalvisible)}>
                <Text
                  style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}
                >
                  Kapat
                </Text>
              </Pressable>
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    height: 120,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.27,
    shadowRadius: 2.65,
    elevation: 6,
  },
  boxone: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingLeft: 10,
    paddingRight: 10,
  },
  boxoneright: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  boxtwo: {
    backgroundColor: "#fff",
    padding: 0,
    margin: 10,
    borderRadius: 10,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#95a99b",

    alignItems: "center",
    marginTop: 10,
    height: 40,
  },
  input: {
    width: "85%",
    fontSize: 14,
    height: "100%",
    padding: 0,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: "#F194FF",
  },
  buttonClose: {
    backgroundColor: "#2196F3",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
  },
  buttongradient: {
    alignSelf: "center",
    width: 120,
    alignItems: "center",
    borderRadius: 5,

    padding: 10,
    margin: 5,
  },
});

export default Header;
