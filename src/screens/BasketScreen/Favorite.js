import React, { useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Text,
  ActivityIndicator,
} from "react-native";
import Stars from "react-native-stars";
import { AuthContext } from "../../context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import Share from "react-native-share";

const Favorite = ({ data, basketApi,setShowMessage }) => {
  const { userInfo } = useContext(AuthContext);
  const navigation = useNavigation();
  const [isLoading, setIsloading] = useState(false);
  const [loadingid, setLoadingid] = useState("");

  const addBasket = async (id) => {
    console.log(id);
    setLoadingid(id);
    try {
      setIsloading(true);
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/cart/addToCart/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
          body: JSON.stringify({
            customer_id: userInfo ? userInfo?.customer_id : "",
            sku_id: "",
            quantity: 1,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);
      if (result) {
        basketApi();
        setIsloading(false);
        setLoadingid("");
        setShowMessage(true)
      } else {
        setIsloading(false);
        setLoadingid("");
        setShowMessage(false)
      }
    } catch (error) {
      console.log("addBasket  " + error);
      setIsloading(false);
      setLoadingid("");
      setShowMessage(false)
    }
  };
  const addFavorite = async (id) => {
    console.log(id);
    if (!userInfo) {
      Alert.alert(
        "Yapı Sepeti",
        "Uygulamaya Giriş yapmadan favorilere ekleyemezsiniz."
      );
    } else {
      try {
        const response = await fetch(
          `https://webv1.yapisepeti.com.tr/customer/addToWishlist/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              customer_id: userInfo?.customer_id,
              product_id: id,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
      } catch (error) {
        console.log("addFavorite  " + error);
      }
    }
  };

  const onShare = async (href) => {
    const shareOptions = {
      title: "Yapı Sepeti",
      url: ` https://www.yapisepeti.com.tr/getProduct/${href}`,
    };
    try {
      const shareResponse = await Share.open(shareOptions);
    } catch (error) {
      console.log("Error=>", error);
    }
  };

  return (
    <View style={styles.favoriteContainer}>
      {data &&
        data?.map((item, index) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Basket", {
                screen: "Urun Detayı",
                params: {
                  id: item.product_id,
                },
              })
            }
            key={index}
            style={styles.productcard}
          >
            <Image
              source={{ uri: item.image }}
              resizeMode="contain"
              style={styles.productImage}
            />
            <Text numberOfLines={2} style={styles.productname}>
              {item.name}
            </Text>
            <View style={styles.star}>
              <Stars
                default={item.rating}
                count={5}
                half={false}
                starSize={50}
                disabled={true}
                fullStar={
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                }
                emptyStar={
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={styles.starIcon}
                  />
                }
              />
              <Text style={{ color: "#333333", fontSize: 14 }}>
                ({item.ratingCount})
              </Text>
            </View>

            <View style={styles.discount}>
              <Text style={styles.firstDiscountext}>{item.price} TL</Text>
              <Text style={styles.secondDiscountext}>%{item.discountRate}</Text>
            </View>
            <Text style={[styles.price, { color: "#252525" }]}>
              {item.special} TL
            </Text>

            <TouchableOpacity
              onPress={() => addBasket(item.product_id)}
              style={styles.addBasket}
            >
              {isLoading && loadingid === item.product_id ? (
                <ActivityIndicator size="small" color="#ff6000" />
              ) : (
                <Text style={{ color: "#333333", fontSize: 14 }}>
                  SEPETE EKLE
                </Text>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => addFavorite(item.product_id)}
              style={styles.favoritebuton}
            >
              <Image
                source={require("../../assets/icons/favorite.png")}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onShare(item.href)}
              style={styles.sharebuton}
            >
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
        ))}
    </View>
  );
};

const styles = StyleSheet.create({
  favoriteContainer: {
    width: "100%",
    // height: '100%',
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    justifyContent: "flex-start",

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
    color: "#333333",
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
