import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const kategoriRenkleri = [
  "#fda13d",
  "#e6e6",
  "#4abef7",
  "#fda",
  "#fda13d",
  "#4abef7",
  "#e23f78",
];

const Category = () => {
  const navigation = useNavigation();
  const [allcategorys, setAllcategorys] = useState([]);

  const getAllcategories = async () => {
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/getCategoriesMain`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result) {
        setAllcategorys(result);
      }
    } catch (error) {
      console.log("CATEGORY  " + error);
    }
  };

  useEffect(() => {
    getAllcategories();
  }, []);

  return (
    <View style={styles.Container}>
      <ScrollView
        pagingEnabled={false}
        horizontal
        style={{ marginRight: 20 }}
        showsHorizontalScrollIndicator={false}
      >
        {allcategorys &&
          allcategorys.map((item, index) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("Home", {
                  screen: "Kategoriler",
                  params: {
                    id: item.category_id,
                    name: item.name,
                    href:item.href
                  },
                })
              }
              key={index}
              style={styles.cardContainer}
            >
              <View
                style={[
                  styles.card1,
                  {
                    backgroundColor:
                      kategoriRenkleri[index % kategoriRenkleri.length],
                  },
                ]}
              >
                <Image
                  // source={require("../../assets/icons/home/yapi_malzemeleri.png")}
                  source={{ uri: item.icon_png }}
                  resizeMode="contain"
                  style={{
                    width: 35,
                    height: 35,
                  }}
                />
              </View>
              <Text style={styles.categoryname}>{item.name}</Text>
            </TouchableOpacity>
          ))}

        {/*  <View style={styles.cardContainer}>
          <View style={[styles.card1, { backgroundColor: "#e6e6" }]}>
            <Image
              source={require("../../assets/icons/home/ev_yasam.png")}
              resizeMode="contain"
              style={{
                width: 35,
                height: 35,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Ev & Yaşam</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, { backgroundColor: "#4abef7" }]}>
            <Image
              source={require("../../assets/icons/home/elektronik_beyaz_esya.png")}
              resizeMode="contain"
              style={{
                width: 35,
                height: 35,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Elektronik & Beyaz Eşya</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, { backgroundColor: "#fda" }]}>
            <Image
              source={require("../../assets/icons/home/aydinlatma_elektrik.png")}
              resizeMode="contain"
              style={{
                width: 45,
                height: 45,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Aydınlatma & Elektirik</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, { backgroundColor: "#fda13d" }]}>
            <Image
              source={require("../../assets/icons/home/hirdavat_oto.png")}
              resizeMode="contain"
              style={{
                width: 40,
                height: 40,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Hırdavat & Otomotiv</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, { backgroundColor: "#4abef7" }]}>
            <Image
              source={require("../../assets/icons/home/bahce_petshop.png")}
              resizeMode="contain"
              style={{
                width: 40,
                height: 40,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Bahçe & Pet Shop</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, { backgroundColor: "#e23f78" }]}>
            <Image
              source={require("../../assets/icons/home/spor_outdoor.png")}
              resizeMode="contain"
              style={{
                width: 40,
                height: 40,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Spor & Outdoor</Text>
        </View> */}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  Container: {
    width: "100%",
    marginTop: 10,
    marginLeft: 5,
    height: 130,
    alignItems: "center",
    justifyContent: "center",
  },
  cardContainer: {
    width: 100,
    height: "100%",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  card1: {
    width: 70,
    height: 70,
    margin: 10,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryname: {
    textAlign: "center",
    color: "#333333",
    fontSize: 14,
  },
});

export default Category;
