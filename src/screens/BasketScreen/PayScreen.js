import React, { useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  Image,
  TouchableOpacity,
  Pressable,
  Dimensions,
  ScrollView,
  TextInput,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Modal from "react-native-modal";
import CheckBox from "@react-native-community/checkbox";
import Footyer from "../../component/home/Footyer";
import { useIsFocused } from "@react-navigation/native";
import { AuthContext } from "../../context/AuthContext";
import MaskInput from "react-native-mask-input";

const PayScreen = ({ navigation }) => {
  const { userInfo } = useContext(AuthContext);
  const [modalAdres, setModaladres] = useState(false);
  const [modalFaturaAdres, setModalFaturaadres] = useState(false);
  const animationIn = "slideInLeft";
  const animationOut = "slideOutLeft";
  const [priceModal, setPriceModal] = useState(false);
  const [isSelected, setSelection] = useState(false);
  const [text, onChangeText] = useState("");
  const isFocused = useIsFocused();
  const [teslimatAdresi, setTeslimatadresi] = useState([]);
  const [faturaAdresi, setFaturaAdresi] = useState([]);
  const [bankaInfo, setBankainfo] = useState(null);
  const [basketItem, setBasketitem] = useState([]);
  const [basketproducts, setBasketProducts] = useState([]);
  const [userCardInfo, setUserCardinfo] = useState({
    name: "",
    surname: "",
    cardnumber: "",
    sonkul: "",
    cvv: "",
  });

  // ${userInfo?.customer_id}
  // https://webv1.yapisepeti.com.tr/customer/getaddress/2340
  const getTeslimatAdreslerim = async () => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/customer/getaddress/3356`,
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
      //  console.log(result);
      if (result) {
        setTeslimatadresi(result);
      } else {
        setTeslimatadresi([]);
      }
    } catch (error) {
      console.log("getAdreslerim " + error);
    }
  };
  const getFaturaAdreslerim = async () => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/customer/getinvaddress/3356`,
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
      //  console.log(result)
      if (result) {
        setFaturaAdresi(result);
      } else {
        setFaturaAdresi([]);
      }
    } catch (error) {
      console.log("getFaturaAdreslerim " + error);
    }
  };

  const getBankabilgi = async (kardid) => {
    if (kardid.length === 6) {
      try {
        const response = await fetch(
          `https://webv1.yapisepeti.com.tr/cart/getBank?key=${kardid}`,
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
        console.log(result);
        if (result.error === false) {
          setBankainfo(result.response);
        } else {
          setBankainfo([]);
        }
      } catch (error) {
        console.log("getFaturaAdreslerim " + error);
      }
    }
  };
  const basketApi = async () => {
    try {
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
      if (result) {
        setBasketitem(result.totals);
        setBasketProducts(result.cart);
      } else {
        setBasketitem([]);
        setBasketProducts([]);
      }
    } catch (error) {
      console.log("basketApi " + error);
    }
  };

  useEffect(() => {
    if (isFocused) {
      getTeslimatAdreslerim();
      getFaturaAdreslerim();
      basketApi();
    }
  }, [isFocused]);

  useEffect(() => {
    if (userCardInfo.cardnumber) {
      const alphanumericOnly = userCardInfo.cardnumber.replace(/\W/g, ""); // Alfanumerik olmayan karakterleri kaldır
      const firstSixChars = alphanumericOnly.substring(0, 6);
      getBankabilgi(firstSixChars);
    }
  }, [userCardInfo.cardnumber]);

  //  console.log(teslimatAdresi);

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
  //  payment_addr fatura adresi id
  // shipping_addr teslimat adresi id
  // }

  // https://webv1.yapisepeti.com.tr/cart/getBank?key=435508 apisi banka idsini döndürüyor

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#ff3d4e"]}
        style={styles.gradient}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        <Image
          source={require("../../assets/icons/safe.png")}
          resizeMode="contain"
          style={styles.safeicon}
        />
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
          Güvenli Alışveriş
        </Text>
      </LinearGradient>

      <ScrollView style={styles.body}>
        <TouchableOpacity
          onPress={() => setModaladres(true)}
          style={styles.adres}
        >
          <Text style={styles.adrestext}>Teslimat Adresim</Text>
          <View style={styles.flex}>
            <Text style={styles.adrestext}>Ev Adresim</Text>
            <Image
              source={require("../../assets/icons/downdaire.png")}
              resizeMode="contain"
              style={styles.downicon}
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.adres}
          onPress={() => setModalFaturaadres(true)}
        >
          <Text style={styles.adrestext}>Fatura Adresim</Text>
          <View style={styles.flex}>
            <Text style={styles.adrestext}>KOORDİNANT TARIM A.Ş</Text>
            <Image
              source={require("../../assets/icons/downdaire.png")}
              resizeMode="contain"
              style={styles.downicon}
            />
          </View>
        </TouchableOpacity>
        <View style={styles.cardContainer}>
          {bankaInfo && (
            <View style={styles.cardHeader}>
              <View style={styles.cardheaderleft}>
                <View style={styles.maximumcontainer}>
                  <Image
                    source={require("../../assets/icons/maximum.png")}
                    resizeMode="contain"
                    style={styles.maximumicon}
                  />
                </View>
                <View>
                  <Text style={styles.cardname}>
                    {userCardInfo.name} {userCardInfo.surname}
                  </Text>
                  <Text style={styles.cardname}>{userCardInfo.cardnumber}</Text>
                </View>
              </View>
              <Image
                source={require("../../assets/icons/mastercard2.png")}
                resizeMode="contain"
                style={styles.mastericon}
              />
            </View>
          )}
          <View style={styles.cardbody}>
            <Text style={styles.inputext}>Kart Üzerindeki İsim</Text>
            <TextInput
              style={styles.input}
              placeholder="Kart Üzerindeki İsim"
              autoCapitalize="sentences"
              placeholderTextColor={"grey"}
              numberOfLines={1}
              autoCorrect={false}
              textColor={"#333333"}
              onChangeText={(text) =>
                setUserCardinfo({ ...userCardInfo, name: text })
              }
              value={userCardInfo.name}
            />
            <Text style={styles.inputext}>Kart Üzerindeki Soyisim</Text>
            <TextInput
              style={styles.input}
              placeholder="Kart Üzerindeki Soyisim"
              autoCapitalize="sentences"
              placeholderTextColor={"grey"}
              numberOfLines={1}
              autoCorrect={false}
              textColor={"#333333"}
              onChangeText={(text) =>
                setUserCardinfo({ ...userCardInfo, surname: text })
              }
              value={userCardInfo.surname}
            />
            <Text style={styles.inputext}>Kart Numarası</Text>
            <MaskInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="0000 0000 0000 0000"
              autoCapitalize="characters"
              placeholderTextColor={"grey"}
              numberOfLines={1}
              // maxLength={20}
              textColor={"#333333"}
              mask={[
                /\d/,
                /\d/,
                /\d/,
                /\d/,
                " ",
                /\d/,
                /\d/,
                /\d/,
                /\d/,
                " ",
                /\d/,
                /\d/,
                /\d/,
                /\d/,
                " ",
                /\d/,
                /\d/,
                /\d/,
                /\d/,
              ]}
              onChangeText={(text) =>
                setUserCardinfo({ ...userCardInfo, cardnumber: text })
              }
              value={userCardInfo.cardnumber}
            />
            <View style={styles.cvvdategroup}>
              <View style={{ width: "48%" }}>
                <Text style={styles.inputext}>Son Kul. Tarihi</Text>
                <MaskInput
                  style={styles.input}
                  keyboardType="numeric"
                  placeholder="Ay/Yıl"
                  autoCapitalize="characters"
                  placeholderTextColor={"grey"}
                  numberOfLines={1}
                  textColor={"#333333"}
                  mask={[/\d/, /\d/, "/", /\d/, /\d/]}
                  onChangeText={(text) =>
                    setUserCardinfo({ ...userCardInfo, sonkul: text })
                  }
                  value={userCardInfo.sonkul}
                />
              </View>
              <View style={{ width: "48%" }}>
                <Text style={styles.inputext}>Güvenlik Kodu</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  placeholder="CVV"
                  autoCapitalize="characters"
                  placeholderTextColor={"grey"}
                  numberOfLines={1}
                  textColor={"#333333"}
                  onChangeText={(text) =>
                    setUserCardinfo({ ...userCardInfo, cvv: text })
                  }
                  value={userCardInfo.cvv}
                />
              </View>
            </View>
          </View>
          {bankaInfo && (
            <View style={styles.cardfooter}>
              <View style={styles.cardfootergroup}>
                <CheckBox
                  disabled={false}
                  value={isSelected}
                  onValueChange={(newValue) => setSelection(newValue)}
                  style={styles.checkbox}
                  boxType="square"
                  onCheckColor={isSelected ? "#ff6000" : "grey"}
                  onTintColor={isSelected ? "#ff6000" : "grey"}
                />
                <CheckBox
                  disabled={false}
                  value={isSelected}
                  onValueChange={(newValue) => setSelection(newValue)}
                  style={styles.checkbox}
                  boxType="square"
                  onCheckColor={isSelected ? "#ff6000" : "grey"}
                  onTintColor={isSelected ? "#ff6000" : "grey"}
                />
                <CheckBox
                  disabled={false}
                  value={isSelected}
                  onValueChange={(newValue) => setSelection(newValue)}
                  style={styles.checkbox}
                  boxType="square"
                  onCheckColor={isSelected ? "#ff6000" : "grey"}
                  onTintColor={isSelected ? "#ff6000" : "grey"}
                />
                <CheckBox
                  disabled={false}
                  value={isSelected}
                  onValueChange={(newValue) => setSelection(newValue)}
                  style={styles.checkbox}
                  boxType="square"
                  onCheckColor={isSelected ? "#ff6000" : "grey"}
                  onTintColor={isSelected ? "#ff6000" : "grey"}
                />
              </View>
              <View style={styles.cardfootergroup}>
                <Text style={styles.taksit}>Taksit</Text>
                <View style={styles.boxone}>
                  <Text>Peşin</Text>
                </View>
                <View style={styles.boxtwo}>
                  <Text>2 Taksit</Text>
                </View>
                <View style={styles.boxone}>
                  <Text>3 Taksit</Text>
                </View>
                <View style={styles.boxtwo}>
                  <Text>5 Taksit</Text>
                </View>
              </View>
              <View style={styles.cardfootergroup}>
                <Text style={styles.taksit}>Taksit</Text>
                <View style={styles.boxone}>
                  <Text>10.000,00</Text>
                </View>
                <View style={styles.boxtwo}>
                  <Text>5.000,00</Text>
                </View>
                <View style={styles.boxone}>
                  <Text>3.333,33</Text>
                </View>
                <View style={styles.boxtwo}>
                  <Text>2.000,0</Text>
                </View>
              </View>
              <View style={styles.cardfootergroup}>
                <Text style={styles.taksit}>Taksit</Text>
                <View style={styles.boxone}>
                  <Text>10.000,00</Text>
                </View>
                <View style={styles.boxtwo}>
                  <Text>10.000,00</Text>
                </View>
                <View style={styles.boxone}>
                  <Text>10.000,00</Text>
                </View>
                <View style={styles.boxtwo}>
                  <Text>10.000,00</Text>
                </View>
              </View>
            </View>
          )}
        </View>
        {basketproducts[0] !== undefined &&
          basketproducts.map((item, index) => (
            <View key={index} style={styles.productcardcontainer}>
              {item.items.map((second, secondary) => (
                <View key={secondary}>
                  <View style={styles.productinfo}>
                    <Image
                      source={{uri:second.image}}
                      resizeMode="stretch"
                      style={{
                        width: 65,
                        height: 65,
                        borderRadius: 10,
                        marginRight: 10,
                      }}
                    />
                    <Text numberOfLines={2} style={styles.prodcutname}>
                     {second.name}
                    </Text>
                  </View>
                  <View
                    style={{
                      // backgroundColor: value,
                      borderColor: "lightgrey",
                      borderWidth: 1,
                      borderRadius: 5,
                      marginBottom: 10,
                      width: "100%",
                      backgroundColor: "#fff",
                      marginTop: 10,
                    }}
                  >
                    <TextInput
                      editable
                      multiline
                      numberOfLines={4}
                      maxLength={40}
                      onChangeText={(text) => onChangeText(text)}
                      value={text}
                      style={{ padding: 10, height: 80, color: "#424242" }}
                      placeholder="Sipariş Notu"
                    />
                  </View>
                </View>
              ))}

              <View style={styles.productfooter}>
                <Text style={styles.productfooterlefttext}>
                  Satıcı :
                  <Text style={{ color: "blue", fontWeight: "500" }}>
                    {item.seller_info}
                  </Text>
                </Text>
                <TouchableOpacity>
                  <Text style={styles.productfooterrightext}>
                    Sipariş Notunu Kaydet
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

        <View style={styles.onbilgicontainer}>
          <Text style={{ fontWeight: "bold", marginBottom: 5, fontSize: 16 }}>
            Ön Bilgilendirme Forumu
          </Text>
          <Text>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Placeat
            eligendi mollitia modi praesentium odit dolorem eveniet repellat
            voluptatum expedita facere!
          </Text>
          <TouchableOpacity style={{ alignSelf: "flex-end", marginTop: 10 }}>
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 16,
                color: "#424242",
              }}
            >
              Devamını Oku
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.mesafeli}>
          <Text style={{ fontWeight: "bold", fontSize: 16 }}>
            Mesafeli Satış Sözleşmesi
          </Text>

          <TouchableOpacity>
            <Image
              source={require("../../assets/icons/downdaire.png")}
              resizeMode="contain"
              style={styles.downicon}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.cizgisecond} />

        <Footyer visible={false} />
      </ScrollView>

      {/* teslimat adres */}
      <Modal
        transparent={true}
        isVisible={modalAdres}
        style={{ margin: 0 }}
        animationIn={animationIn}
        animationOut={animationOut}
        onRequestClose={() => {
          setModaladres(!modalAdres);
        }}
      >
        <SafeAreaView style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modaltext}>Ev Adresim</Text>
            <Text>
              Parsana Mah. Zümrütova sok. Selçuker Plaza No:1/2 Selçuklu/Konya
            </Text>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("Basket", {
                  screen: "TeslimatAdreslerimScreen",
                })
              }
              style={styles.addadresbtn}
            >
              <Text style={styles.addadrestext}>Yeni Teslimat Adresi Ekle</Text>
            </TouchableOpacity>
            <View style={styles.cizgi} />
            <TouchableOpacity
              style={styles.exit}
              onPress={() => setModaladres(!modalAdres)}
            >
              <Image
                source={require("../../assets/icons/cancel.png")}
                resizeMode="contain"
                style={styles.exiticon}
              />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
      {/* fatura adres */}
      <Modal
        transparent={true}
        isVisible={modalFaturaAdres}
        style={{ margin: 0 }}
        animationIn={animationIn}
        animationOut={animationOut}
        onRequestClose={() => {
          setModalFaturaadres(!modalFaturaAdres);
        }}
      >
        <SafeAreaView style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modaltext}>Ev Adresim</Text>
            <Text>
              Parsana Mah. Zümrütova sok. Selçuker Plaza No:1/2 Selçuklu/Konya
            </Text>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("Basket", {
                  screen: "FaturaAdreslerimScreen",
                })
              }
              style={styles.addadresbtn}
            >
              <Text style={styles.addadrestext}>Yeni Fatura Adresi Ekle</Text>
            </TouchableOpacity>
            <View style={styles.cizgi} />
            <TouchableOpacity
              style={styles.exit}
              onPress={() => setModalFaturaadres(!modalFaturaAdres)}
            >
              <Image
                source={require("../../assets/icons/cancel.png")}
                resizeMode="contain"
                style={styles.exiticon}
              />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
      {priceModal && (
        <View style={styles.priceDetail}>
          <View style={styles.cizgi} />
          <View style={styles.priceDetailInfo}>
            {basketItem && basketItem?.shipping !== 0 && (
              <View style={styles.priceDetailInfoExtra}>
                <Text style={styles.priceDetailInfoExtralabel}>Kargo</Text>
                <Text style={styles.priceDetailInfoExtraprice}>
                  +{basketItem?.shipping} TL
                </Text>
              </View>
            )}
            {basketItem && basketItem?.price && (
              <View style={styles.priceDetailInfoExtra}>
                <Text style={styles.priceDetailInfoExtralabel}>Ürünler</Text>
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
              <TouchableOpacity onPress={() => setPriceModal(!priceModal)}>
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
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
  },
  adres: {
    flexDirection: "row",
    width: "100%",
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
    padding: 15,
    alignSelf: "center",
    borderRadius: 5,
    marginTop: 15,
    justifyContent: "space-between",
    marginBottom: 10,
    position: "relative",
  },
  adrestext: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#424242",
  },
  flex: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  safeicon: {
    width: 25,
    height: 25,
    marginRight: 10,
    tintColor: "#fff",
  },
  downicon: {
    width: 22,
    height: 22,
    marginLeft: 10,
  },
  centeredView: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    top: 150,
  },
  modalView: {
    margin: 10,
    backgroundColor: "white",
    padding: 20,
    width: "95%",
    // alignItems: 'center',
    borderRadius: 5,
  },
  modaltext: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  addadresbtn: {
    marginTop: 60,
    alignSelf: "center",
  },
  addadrestext: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#ff6000",
  },
  exit: {
    position: "absolute",
    right: 10,
    top: 10,
  },
  exiticon: {
    width: 22,
    height: 22,
    tintColor: "#ff6000",
  },
  cizgi: {
    width: 50,
    borderWidth: 2,
    borderColor: "lightgrey",
    alignSelf: "center",
    marginTop: 15,
    borderRadius: 10,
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
    fontSize: 20,
    fontWeight: "bold",
  },
  priceDetail: {
    borderBottomWidth: 1,
    borderColor: "lightgrey",
    padding: 10,
    zIndex: 1,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -10,
    },
    shadowOpacity: 0.14,
    shadowRadius: 2.27,
    elevation: 10,
    backgroundColor: "#fff",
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
  },
  priceDetailInfoExtralabel: {
    fontSize: 16,
    fontWeight: "bold",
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
  body: {
    flex: 1,
    marginBottom: 20,
    padding: 10,
  },
  cardContainer: {
    borderWidth: 1,
    borderColor: "#ff6000",
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
  cardHeader: {
    borderWidth: 1,
    borderColor: "lightgrey",
    padding: 10,
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  mastericon: {
    width: 50,
    height: 50,
  },
  cardheaderleft: {
    flexDirection: "row",
    alignItems: "center",
  },
  maximumicon: {
    width: 100,
    height: 40,
  },
  maximumcontainer: {
    marginRight: 10,
    paddingTop: 1,
    borderWidth: 1,
    borderColor: "lightgrey",
    borderRadius: 5,
    paddingBottom: 1,
  },
  cardname: {
    color: "#424242",
    fontWeight: "600",
  },
  cardbody: {
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    fontSize: 16,
    padding: 10,
    borderRadius: 10,
    borderColor: "lightgrey",
    marginBottom: 10,
    height: 45,
  },
  inputext: {
    fontSize: 14,
    color: "#424242",
    marginBottom: 5,
    fontWeight: "600",
  },
  cvvdategroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardfooter: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  cardfootergroup: {
    alignItems: "center",
  },
  checkbox: {
    width: 25,
    height: 25,
    marginBottom: 10,
  },
  taksit: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 20,
  },
  boxone: {
    backgroundColor: "#f5f5f5",
    padding: 10,
    borderRadius: 5,
    width: 100,
    alignItems: "center",
    marginBottom: 10,
  },
  boxtwo: {
    marginBottom: 10,
  },
  productcardcontainer: {
    borderWidth: 1,
    borderColor: "lightgrey",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  productinfo: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  prodcutname: {
    width: "75%",
    fontSize: 14,
    color: "#424242",
  },
  productfooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  productfooterlefttext: {
    fontSize: 14,
    fontWeight: "bold",
    width: "40%",
    marginRight: 5,
  },
  productfooterrightext: {
    color: "#ff6000",
    fontWeight: "800",
    fontSize: 14,
  },
  onbilgicontainer: {
    borderWidth: 1,
    borderColor: "lightgrey",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  mesafeli: {
    borderWidth: 1,
    borderColor: "lightgrey",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cizgisecond: {
    width: "100%",
    borderWidth: 1,
    borderColor: "lightgrey",
    marginTop: 10,
  },
});

export default PayScreen;
