/* eslint-disable react-native/no-inline-styles */
import React, { useContext } from "react";
import {
  View,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../../context/AuthContext";

const Header = () => {
  const navigation = useNavigation();

  const { userInfo } = useContext(AuthContext);

  return (
    <View style={styles.card}>
      <View style={styles.boxone}>
        <Image
          source={require("../../assets/icons/home/yapisepetilogo.png")}
          resizeMode="contain"
          style={{
            width: 120,
            height: 60,
          }}
        />
        <View style={styles.boxoneright}>
          <Image
            source={require("../../assets/icons/home/images.png")}
            resizeMode="contain"
            style={{
              width: 30,
              height: 30,
              marginRight: 15,
            }}
          />

          <Image
            source={require("../../assets/icons/home/notification-bell.png")}
            resizeMode="contain"
            style={{
              width: 30,
              height: 30,
              marginRight: 15,
            }}
          />

          <TouchableOpacity
            onPress={() =>
              !userInfo 
                ? navigation.navigate("Login")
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
      <View style={styles.boxtwo}>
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
        />
      </View>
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
  },
});

export default Header;
