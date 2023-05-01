import React, { useState, useEffect, useContext } from "react";
import { View, StyleSheet, TouchableOpacity, Image, Text } from "react-native";


const Favorite = () => {


  return (
    <View style={styles.favoriteContainer}>
      <TouchableOpacity style={styles.productcard}>
        <Image
          source={require("../../assets/image/home/superfiyat1.jpeg")}
          resizeMode="stretch"
          style={styles.productImage}
        />
        <Text numberOfLines={2} style={styles.productname}>
          Hikoki WH18DD 18V/5Ah. 140Nm Kömürsüz Şarjlı Darbeli Torklu Vidalama
        </Text>
        <View style={styles.star}>
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Text>(0)</Text>
        </View>

        <Text style={styles.price}>10000,00 TL</Text>

        <TouchableOpacity style={styles.addBasket}>
          <Text>SEPETE EKLE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoritebuton}>
          <Image
            source={require("../../assets/icons/favorite.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.sharebuton}>
          <Image
            source={require("../../assets/icons/share.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
            }}
          />
        </TouchableOpacity>
      </TouchableOpacity>
      <TouchableOpacity style={styles.productcard}>
        <Image
          source={require("../../assets/image/home/superfiyat1.jpeg")}
          resizeMode="stretch"
          style={styles.productImage}
        />
        <Text numberOfLines={2} style={styles.productname}>
          Hikoki WH18DD 18V/5Ah. 140Nm Kömürsüz Şarjlı Darbeli Torklu Vidalama
        </Text>
        <View style={styles.star}>
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Text>(0)</Text>
        </View>

        <Text style={styles.price}>10000,00 TL</Text>

        <TouchableOpacity style={styles.addBasket}>
          <Text>SEPETE EKLE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoritebuton}>
          <Image
            source={require("../../assets/icons/favorite.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.sharebuton}>
          <Image
            source={require("../../assets/icons/share.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
            }}
          />
        </TouchableOpacity>
      </TouchableOpacity>
      <TouchableOpacity style={styles.productcard}>
        <Image
          source={require("../../assets/image/home/superfiyat1.jpeg")}
          resizeMode="stretch"
          style={styles.productImage}
        />
        <Text numberOfLines={2} style={styles.productname}>
          Hikoki WH18DD 18V/5Ah. 140Nm Kömürsüz Şarjlı Darbeli Torklu Vidalama
        </Text>
        <View style={styles.star}>
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Text>(0)</Text>
        </View>

        <Text style={styles.price}>10000,00 TL</Text>

        <TouchableOpacity style={styles.addBasket}>
          <Text>SEPETE EKLE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoritebuton}>
          <Image
            source={require("../../assets/icons/favorite.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.sharebuton}>
          <Image
            source={require("../../assets/icons/share.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
            }}
          />
        </TouchableOpacity>
      </TouchableOpacity>
      <TouchableOpacity style={styles.productcard}>
        <Image
          source={require("../../assets/image/home/superfiyat1.jpeg")}
          resizeMode="stretch"
          style={styles.productImage}
        />
        <Text numberOfLines={2} style={styles.productname}>
          Hikoki WH18DD 18V/5Ah. 140Nm Kömürsüz Şarjlı Darbeli Torklu Vidalama
        </Text>
        <View style={styles.star}>
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Image
            source={require("../../assets/icons/star.png")}
            resizeMode="stretch"
            style={styles.starIcon}
          />
          <Text>(0)</Text>
        </View>

        <Text style={styles.price}>10000,00 TL</Text>

        <TouchableOpacity style={styles.addBasket}>
          <Text>SEPETE EKLE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoritebuton}>
          <Image
            source={require("../../assets/icons/favorite.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.sharebuton}>
          <Image
            source={require("../../assets/icons/share.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
            }}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  favoriteContainer: {
    width: "100%",
    // height: '100%',
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",

    marginBottom: 20,
  },
  productcard: {
    width: "47%",
    height: 350,
    alignItems: "flex-start",
    justifyContent: "space-around",
    margin: 5,
    position: "relative",
    // marginBottom: 20,
  },
  productImage: {
    height: 180,
    width: "90%",
    margin: 10,
  },
  price: {
    fontSize: 16,
    color: "#252525",
    fontWeight: "600",
    marginLeft: 10,
    marginTop: 10,
  },
  addBasket: {
    alignSelf: "center",
    marginTop: 10,
    borderWidth: 1,
    padding: 5,
    width: "100%",
    alignItems: "center",
    borderRadius: 5,
  },
  productname: {
    marginBottom: 20,
    marginLeft: 10,
  },
  star: {
    flexDirection: "row",
    marginLeft: 10,
  },
  starIcon: {
    tintColor: "darkgrey",
    width: 15,
    height: 15,
    marginRight: 5,
  },
  favoritebuton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#fff",
    padding: 5,
    borderRadius: 100,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  sharebuton: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#fff",
    padding: 5,
    borderRadius: 100,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  discount: {
    flexDirection: "row",
    marginTop: 10,
    marginLeft: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  firstDiscountext: {
    color: "darkgrey",
    marginRight: 10,
    color: "darkgrey",
    textDecorationLine: "line-through",
    fontSize: 16,
  },
  secondDiscountext: {
    fontSize: 16,
    color: "#008000",
    fontWeight: "600",
  },
});

export default Favorite;
