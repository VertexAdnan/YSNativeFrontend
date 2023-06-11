import React, { useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import Footyer from "../../component/home/Footyer";
import Stars from "react-native-stars";
import { AuthContext } from "../../context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import Share from "react-native-share";

const Septtegulduren = () => {
  const [smileInfo, setSmileinfo] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const { userInfo } = useContext(AuthContext);
  const navigation = useNavigation();
  const [sepetLoading, setSepetloading] = useState(false);
  const [loadingid, setLoadingid] = useState("");

  const sepetteguldurenApi = async () => {
    try {
      setIsloading(true);
      const response = await fetch(
        "https://webv2.yapisepeti.com.tr/template/smileInBasket",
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
        setSmileinfo(result);
        setIsloading(false);
      } else {
        setSmileinfo([]);
        setIsloading(false);
      }
    } catch (error) {
      console.log("sepetteguldurenApi " + error);
      setIsloading(false);
    }
  };

  useEffect(() => {
    sepetteguldurenApi();
  }, []);

  const addFavorite = async (id) => {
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

  const addBasket = async (id) => {
    console.log(id);
    setLoadingid(id);
    try {
      setSepetloading(true);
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
      setLoadingid("");
      setSepetloading(false);
    } catch (error) {
      console.log("addBasket  " + error);
      setLoadingid("");
      setSepetloading(false);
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
    <SafeAreaView style={styles.container}>
      {!isLoading ? (
        smileInfo ? (
          <ScrollView style={{ flex: 1 }}>
            <View style={styles.header}>
              {/* <Image
                source={require("../../assets/image/home/extra/top.png")}
                resizeMode="stretch"
                style={styles.topImage}
              /> */}
              <Image
                source={{ uri: smileInfo?.page[0]?.banner }}
                resizeMode="stretch"
                style={styles.altImage}
              />
            </View>
            <View style={styles.body}>
              {smileInfo?.banners?.map((item, index) => (
                <Image
                  key={index}
                  source={{ uri: item.image }}
                  resizeMode="stretch"
                  style={styles.bodyImage}
                />
              ))}
            </View>
            <View style={styles.category}>
              {smileInfo?.products?.products?.map((item, index) => (
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate("Category", {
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
                          resizeMode="contain"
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
                    <Text style={{ color: "#333333", fontSize: 14 }}>({item.ratingCount})</Text>
                  </View>

                  <View style={styles.discount}>
                    <Text style={styles.firstDiscountext}>{item.price} TL</Text>
                    <Text style={styles.secondDiscountext}>
                      %{item.discountRate}
                    </Text>
                  </View>
                  <Text style={[styles.price, { color: "#252525" }]}>
                    {item.special} TL
                  </Text>

                  <TouchableOpacity
                    onPress={() => addBasket(item.product_id)}
                    style={styles.addBasket}
                  >
                    {sepetLoading && loadingid === item.product_id ? (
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
            <View style={styles.cizgi} />
            <Footyer />
          </ScrollView>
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
        )
      ) : (
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            backgroundColor: "#fff",
          }}
        >
          <Image
            source={require("../../assets/animated/loading.gif")}
            style={{ width: 150, height: 150 }}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    width: "100%",
    height: 220,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,

    elevation: 8,
  },
  topImage: {
    width: "100%",
    height: "25%",
  },
  altImage: {
    width: "100%",
    height: "100%",
  },
  body: {
    padding: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  bodyImage: {
    width: "47%",
    height: 200,
    margin: 5,
    borderRadius: 20,
  },
  category: {
    padding: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  productcard: {
    width: "44%",
    height: 350,
    alignItems: "flex-start",
    justifyContent: "space-around",
    margin: 10,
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
    borderRadius: 10,
  },
  productname: {
    marginBottom: 20,
    marginLeft: 10,
    color:"#333333"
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
  cizgi: {
    borderBottomWidth: 2,
    marginTop: 40,
    marginBottom: 30,
    borderColor: "darkgrey",
  },
});

export default Septtegulduren;
