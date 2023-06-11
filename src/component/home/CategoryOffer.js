import React, { useContext, useState } from "react";
import {
  Image,
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import Stars from "react-native-stars";
import { AuthContext } from "../../context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import Share from "react-native-share";

const CategoryOffer = ({ image, products, setShowMessage }) => {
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

      if (result.error === false) {
        setIsloading(false);
        setShowMessage(true);
      } else {
        setIsloading(false);
        setShowMessage(false);
      }
    } catch (error) {
      console.log("addBasket  " + error);
      setIsloading(false);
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
    <View style={styles.sliderContainer}>
      <Image source={image} resizeMode="stretch" style={styles.categoryImage} />
      <ScrollView
        pagingEnabled={false}
        horizontal
        style={{ marginRight: 20, marginTop: 20 }}
        showsHorizontalScrollIndicator={false}
      >
        {products &&
          products.products.map((item, index) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("Home", {
                  screen: "Urun Detayı",
                  params: {
                    id: item.product_id,
                  },
                })
              }
              key={index}
              style={styles.slide}
            >
              <Image
                source={{ uri: item.image }}
                resizeMode="contain"
                style={styles.sliderImage}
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
                <Text>({item.ratingCount})</Text>
              </View>
              <View style={styles.discount}>
                <Text style={styles.firstDiscountext}>{item.price} TL </Text>
                <Text style={styles.secondDiscountext}>
                  %{item.discountRate}{" "}
                  <Image
                    source={require("../../assets/icons/bottomarrow.png")}
                    resizeMode="stretch"
                    style={styles.bottomarrow}
                  />
                </Text>
              </View>

              <Text style={styles.price}>{item.special} TL</Text>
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
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  sliderContainer: {
    width: "100%",
    marginTop: 20,
    justifyContent: "center",
  },
  slide: {
    width: 150,
    minHeight: 130,
    alignItems: "flex-start",
    justifyContent: "space-between",

    margin: 10,
  },
  sliderImage: {
    height: 100,
    width: "100%",
    margin: 10,
    marginBottom: 40,
  },
  headertext: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 15,
    marginBottom: 20,
  },
  productname: {
    marginBottom: 20,
    marginLeft: 10,
    color: "#333333",
    fontSize: 14,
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
  discount: {
    flexDirection: "row",
    marginTop: 10,
    marginLeft: 10,
  },
  firstDiscountext: {
    color: "darkgrey",
    marginRight: 10,
    color: "darkgrey",
    textDecorationLine: "line-through",
    fontSize: 16,
  },
  bottomarrow: {
    width: 10,
    height: 10,
    tintColor: "#008000",
  },
  secondDiscountext: {
    fontSize: 16,
    color: "#008000",
    fontWeight: "600",
  },
  price: {
    fontSize: 16,
    color: "#008000",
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
    borderColor: "grey",
    borderRadius: 10,
  },
  categoryImage: {
    width: "100%",
    height: 100,
  },
  favoritebuton: {
    position: "absolute",
    top: 0,
    right: 0,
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
    top: 0,
    left: 0,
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
});

export default CategoryOffer;
