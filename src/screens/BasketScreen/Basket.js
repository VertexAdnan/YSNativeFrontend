import React, { useState, useContext, useEffect } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  Text,
  TouchableOpacity,
} from "react-native";
import Card from "./Card";
import LinearGradient from "react-native-linear-gradient";
import Favorite from "./Favorite";
import Footyer from "../../component/home/Footyer";
import { AuthContext } from "../../context/AuthContext";
import { useIsFocused } from "@react-navigation/native";

const Basket = ({ navigation }) => {
  const [priceModal, setPriceModal] = useState(false);
  const { userInfo } = useContext(AuthContext);
  const [basketItem, setBasketitem] = useState(null);
  const [basketproducts, setBasketProducts] = useState([]);
  const [favoriteproduct, setFavoriteproduct] = useState(null);
  const [onerilenproduct, setOnerilenproduct] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [allSepet, setAllsepet] = useState(null);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (showMessage) {
      const timer = setTimeout(() => {
        setShowMessage(false);
        basketApi();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [showMessage]);

  const basketApi = async () => {
    try {
      setIsloading(true);
      const response = await fetch(
        "https://webv1.yapisepeti.com.tr/cart/getCart",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          withCredentials: true,
          body: JSON.stringify({
            customer_id: userInfo ? userInfo?.customer_id : "",
            // customer_id:1
          }),
        }
      );
      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      const result = await response.json();
      console.log(result);
      if (result) {
        setAllsepet(result);
        setIsloading(false);
        setBasketitem(result?.totals);
        setBasketProducts(result?.cart);
      } else {
        setBasketitem([]);
        setBasketProducts([]);
        setIsloading(false);
      }
    } catch (error) {
      console.log("basketApi " + error);
      setIsloading(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      basketApi();
      önerilenApi();
      faovriteApi();
    }
  }, [isFocused]);

  const faovriteApi = async () => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/customer/wishlist/${
          userInfo ? userInfo?.customer_id : ""
        }`,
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
// console.log(result)
      if (result) {
        setFavoriteproduct(result.products);
      } else {
        setFavoriteproduct([]);
      }
    } catch (error) {
      console.log("faovriteApi " + error);
    }
  };
  const önerilenApi = async () => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/product/getCustomerProducts?customer_id=${
          userInfo ? userInfo?.customer_id : ""
        }`,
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
        console.log(result);
      if (result) {
        setOnerilenproduct(result.products);
      } else {
        setOnerilenproduct([]);
      }
    } catch (error) {
      console.log("önerilenApi " + error);
    }
  };

  //   ---------------------------------------
  //   API URL:order/createOrder
  //   TYPE:POST
  // ---------------------------------------
  // REQUEST:{
  // customer_id (yoksa urlnin sonuna ?cart_id verilecek)
  // coupon_ids:[ ], (seçilen kuponlar) optional
  // user_coupon_id: (secilen harca kazan kuponu) optional

  // //kart bilgileri
  // bank: banka idsi
  // firstname
  // lastname
  // telephone
  // cart_number
  // cvv
  // year
  // month
  // company (optional)

  // }

  return (
    <SafeAreaView style={styles.container}>
      {!isLoading ? (
        <>
          <LinearGradient
            colors={["#fda13d", "#ff3d4e"]}
            style={styles.gradient}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
              Sepetim {basketproducts && `(${basketproducts.length})`}
            </Text>
          </LinearGradient>

          {allSepet?.count !== 0 && (
            <TouchableOpacity
              style={styles.header}
              onPress={() =>
                userInfo
                  ? navigation.navigate("Basket", {
                      screen: "KuponlarimScreen",
                    })
                  : navigation.navigate("Login", {
                      page: "Basket",
                    })
              }
            >
              <Image
                source={require("../../assets/icons/sepet/kupon.png")}
                resizeMode="contain"
                style={{
                  width: 25,
                  height: 25,
                  marginRight: 10,
                  tintColor: "#ff3d4e",
                }}
              />
              <Text style={styles.kupontext}>Kupon Kullan</Text>
            </TouchableOpacity>
          )}

          <ScrollView
            style={[
              styles.body,
              {
                opacity: priceModal ? 0.4 : 1,
              },
            ]}
          >
            <Card
              basketproducts={basketproducts}
              setShowMessage={setShowMessage}
              userInfo={userInfo}
            />

            {favoriteproduct && favoriteproduct?.counts !== 0 && (
              <Text style={styles.favoritetext}>Favorilerine Eklediklerin</Text>
            )}
            <Favorite
              setShowMessage={setShowMessage}
              basketApi={basketApi}
              data={favoriteproduct?.products}
            />
            {onerilenproduct && onerilenproduct?.counts !== 0 && (
              <Text style={styles.favoritetext}>
                En Son İncelediğin Ürünler
              </Text>
            )}
            <Favorite
              setShowMessage={setShowMessage}
              basketApi={basketApi}
              data={onerilenproduct?.products}
            />
            <View style={styles.cizgisecond} />
            <Footyer visible={false} />
          </ScrollView>
          {allSepet?.count !== 0 && (
            <>
              {priceModal && (
                <View style={styles.priceDetail}>
                  <View style={styles.cizgi} />
                  <View style={styles.priceDetailInfo}>
                    {basketItem && basketItem?.shipping !== 0 && (
                      <View style={styles.priceDetailInfoExtra}>
                        <Text style={styles.priceDetailInfoExtralabel}>
                          Kargo
                        </Text>
                        <Text style={styles.priceDetailInfoExtraprice}>
                          +{basketItem?.shipping} TL
                        </Text>
                      </View>
                    )}
                    {basketItem && basketItem?.price && (
                      <View style={styles.priceDetailInfoExtra}>
                        <Text style={styles.priceDetailInfoExtralabel}>
                          Ürünler
                        </Text>
                        <Text style={styles.priceDetailInfoExtraprice}>
                          {basketItem?.price} TL
                        </Text>
                      </View>
                    )}
                  </View>
                  {/* <View style={styles.kuponcontainer}>
                <Text style={styles.priceDetailInfoExtralabel}>Kupon</Text>
                <Text style={styles.kupon}>-100</Text>
              </View> */}
                </View>
              )}
              <View style={styles.footer}>
                <View>
                  {basketproducts[0] !== undefined && (
                    <>
                      <TouchableOpacity
                        onPress={() => setPriceModal(!priceModal)}
                      >
                        <Text style={{ color: "#ff3d4e" }}>Sipariş Detayı</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.flex}
                        onPress={() => setPriceModal(!priceModal)}
                      >
                        {basketItem && basketItem?.total && (
                          <Text style={styles.price}>
                            {Number(basketItem?.total).toFixed(3)} TL
                          </Text>
                        )}
                        <Image
                          source={
                            priceModal
                              ? require("../../assets/icons/down.png")
                              : require("../../assets/icons/up.png")
                          }
                          resizeMode="contain"
                          style={{
                            width: 15,
                            height: 15,
                            marginLeft: 10,
                            tintColor: "#ff3d4e",
                          }}
                        />
                      </TouchableOpacity>
                    </>
                  )}
                </View>

                <TouchableOpacity
                  style={styles.button}
                  onPress={() =>
                    userInfo
                      ? navigation.navigate("Basket", {
                          screen: "PayScreen",
                        })
                      : navigation.navigate("Login", {
                          page: "Basket",
                        })
                  }
                >
                  <Text style={styles.buttontext}>Alışverişi Tamamla</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </>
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
      {showMessage && (
        <View
          style={{
            flex: 1,
            position: "absolute",
            bottom: 80,
            backgroundColor: "#fff",
            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 3,
            },
            shadowOpacity: 0.27,
            shadowRadius: 4.65,

            elevation: 6,
            alignSelf: "center",
            // width: "100%",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            padding: 10,
            borderRadius: 10,
            zIndex: 1,
          }}
        >
          <Image
            source={require("../../assets/icons/okey.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
              marginRight: 5,
            }}
          />
          <Text style={{ color: "#333333", fontSize: 14 }}>
            Sepetiniz başarıyla güncellendi
          </Text>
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

  body: {
    flex: 1,
    marginBottom: 10,
    marginTop: 10,
    padding: 10,
  },
  gradient: {
    width: "100%",
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
  },
  favoritetext: {
    color: "#333333",
    fontWeight: "bold",
    fontSize: 18,
    marginTop: 20,
    marginLeft: 15,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    marginTop: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -5,
    },
    shadowOpacity: 0.24,
    shadowRadius: 2.27,
    elevation: 10,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#ff6000",
    padding: 10,
    borderRadius: 5,
  },
  buttontext: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  flex: {
    flexDirection: "row",
    alignItems: "center",
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
  },
  priceDetail: {
    borderWidth: 1,
    borderColor: "lightgrey",
    padding: 10,
    zIndex: 1,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,

    elevation: 1,
  },
  priceDetailInfo: {
    borderBottomWidth: 1,
    borderColor: "lightgrey",
    padding: 15,
    borderRadius: 10,
  },
  priceDetailInfoExtra: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    color: "#333333",
  },
  priceDetailInfoExtraprice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333333",
  },
  priceDetailInfoExtralabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333333",
  },
  kupon: {
    color: "green",
  },
  kuponcontainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
  },
  cizgi: {
    borderWidth: 2,
    alignSelf: "center",
    borderColor: "lightgrey",
    width: 60,
    borderRadius: 20,
  },
  header: {
    flexDirection: "row",
    width: "90%",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 10,
    alignSelf: "center",
    borderRadius: 5,
    marginTop: 10,
  },
  kupontext: {
    color: "#ff3d4e",
    fontSize: 14,
    fontWeight: "bold",
  },
  cizgisecond: {
    width: "100%",
    borderWidth: 1,
    borderColor: "lightgrey",
    marginTop: 10,
  },
});

export default Basket;
