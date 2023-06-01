import React, { useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Pressable,
  Modal,
  TextInput,
  ActivityIndicator,
  Alert,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import CheckBox from "@react-native-community/checkbox";
import { AuthContext } from "../../context/AuthContext";
import Stars from "react-native-stars";

const YorumlarimScreen = ({ navigation }) => {
  const [control, setControl] = useState("product");
  const [filter, setFilter] = useState("notreviewed");
  const [toolTipVisible, setToolTipVisible] = useState(false);
  const [toolTipVisibletwo, setToolTipVisibletwo] = useState(false);
  const [toolTipVisiblethird, setToolTipVisiblethird] = useState(false);
  const [degerlendirmodal, setUrundegerlendir] = useState(false);
  const [degerlnedironaylaModal, seDegerlendirmeOnaylamodal] = useState(false);
  const [starrate, setStarrate] = useState(0);
  const [modalItem, setModalitem] = useState(null);

  const [value, setValue] = useState("");
  const [text, onChangeText] = useState("");
  const [isSelected, setSelection] = useState(false);
  const { userInfo } = useContext(AuthContext);
  const [allyorumlarim, setAllyorumlarim] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const [allisLoading, setAllisloading] = useState(false);

  const getAllyorumlarim = async () => {
    setAllisloading(true);
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/review/get?type=${control}&status=${filter}&customer_id=${userInfo?.customer_id}`,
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
      if (result) {
        setAllyorumlarim(result.response);
        setAllisloading(false);
      } else {
        setAllyorumlarim([]);
        setAllisloading(false);
      }
    } catch (error) {
      console.log("getAllyorumlarim " + error);
      setAllisloading(false);
    }
  };

  useEffect(() => {
    getAllyorumlarim();
  }, [control, filter]);

  const sendReview = async () => {
    console.log("send çalıştı");
    if (text === "" && starrate === 0) {
      Alert.alert("Yapı Sepeti", "Lütfen boş alanları doldurunuz!");
    } else {
      if (control === "product") {
        setIsloading(true);
        try {
          const response = await fetch(
            `https://webv1.yapisepeti.com.tr/review/addtoproduct/?customer_id=${userInfo?.customer_id}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                product_id: modalItem.product_id,
                review: text,
                rate: starrate,
                perm: isSelected,
              }),
            }
          );

          if (!response.ok) {
            throw new Error(`Error! status: ${response.status}`);
          }

          const result = await response.json();
          console.log(result);
          if (result) {
            seDegerlendirmeOnaylamodal(true);
            setIsloading(false);
            getAllyorumlarim();
          } else {
            Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
            setIsloading(false);
            seDegerlendirmeOnaylamodal(false);
          }
        } catch (error) {
          setIsloading(false);
          seDegerlendirmeOnaylamodal(false);
          console.log("sendReview  " + error);
          Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
        }
      } else {
        setIsloading(true);

        try {
          const response = await fetch(
            `https://webv1.yapisepeti.com.tr/review/addtoseller/?customer_id=${userInfo?.customer_id}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                seller_id: modalItem.seller_id,
                comment: text,
                rate: starrate,
                perm: isSelected,
              }),
            }
          );

          if (!response.ok) {
            throw new Error(`Error! status: ${response.status}`);
          }

          const result = await response.json();
          if (result) {
            seDegerlendirmeOnaylamodal(true);
            setIsloading(false);
          } else {
            Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
            setIsloading(false);
            seDegerlendirmeOnaylamodal(false);
          }
        } catch (error) {
          setIsloading(false);
          seDegerlendirmeOnaylamodal(false);
          console.log("sendReview  " + error);
          Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
        }
      }
    }
  };

  const updateReview = async () => {
    console.log("update çalıştı");
    setToolTipVisible(false);
    if (text === "" && starrate === 0) {
      Alert.alert("Yapı Sepeti", "Lütfen boş alanları doldurunuz!");
    } else {
      if (control === "product") {
        setIsloading(true);
        try {
          const response = await fetch(
            `https://webv1.yapisepeti.com.tr/review/updateproduct/?customer_id=${userInfo?.customer_id}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                product_id: modalItem.product_id,
                review_id: modalItem.review_id,
                review: text,
                rate: starrate,
                perm: isSelected,
              }),
            }
          );

          if (!response.ok) {
            throw new Error(`Error! status: ${response.status}`);
          }

          const result = await response.json();
          console.log(result);
          if (result) {
            seDegerlendirmeOnaylamodal(true);
            setIsloading(false);
            getAllyorumlarim();
          } else {
            Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
            setIsloading(false);
            seDegerlendirmeOnaylamodal(false);
          }
        } catch (error) {
          setIsloading(false);
          seDegerlendirmeOnaylamodal(false);
          console.log("sendReview  " + error);
          Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
        }
      } else {
        setIsloading(true);
        try {
          const response = await fetch(
            `https://webv1.yapisepeti.com.tr/review/updateseller/?customer_id=${userInfo?.customer_id}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                seller_id: modalItem.seller_id,
                comment: text,
                rate: starrate,
                perm: isSelected,
              }),
            }
          );

          if (!response.ok) {
            throw new Error(`Error! status: ${response.status}`);
          }

          const result = await response.json();
          if (result) {
            seDegerlendirmeOnaylamodal(true);
            setIsloading(false);
            getAllyorumlarim();
          } else {
            Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
            setIsloading(false);
            seDegerlendirmeOnaylamodal(false);
          }
        } catch (error) {
          setIsloading(false);
          seDegerlendirmeOnaylamodal(false);
          console.log("sendReview  " + error);
          Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
        }
      }
    }
  };

  const deleteReview = async (item) => {
    console.log(item);
    console.log("delete çalıştı");
    if (control === "product") {
      setIsloading(true);
      try {
        const response = await fetch(
          `https://webv1.yapisepeti.com.tr/review/deleteproduct/?customer_id=${userInfo?.customer_id}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              review_id: item.review_id,
              product_id: item.product_id,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        if (result) {
          seDegerlendirmeOnaylamodal(true);
          setIsloading(false);
          getAllyorumlarim();
        } else {
          Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
          setIsloading(false);
          seDegerlendirmeOnaylamodal(false);
        }
      } catch (error) {
        setIsloading(false);
        seDegerlendirmeOnaylamodal(false);
        console.log("sendReview  " + error);
        Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
      }
    } else {
      setIsloading(true);
      try {
        const response = await fetch(
          `https://webv1.yapisepeti.com.tr/review/deleteseller/?customer_id=${userInfo?.customer_id}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              seller_id: item.seller_id,
              review_id: item.review_id,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        if (result) {
          seDegerlendirmeOnaylamodal(true);
          setIsloading(false);
          getAllyorumlarim();
        } else {
          Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
          setIsloading(false);
          seDegerlendirmeOnaylamodal(false);
        }
      } catch (error) {
        setIsloading(false);
        seDegerlendirmeOnaylamodal(false);
        console.log("sendReview  " + error);
        Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
      }
    }
  
  };

  const addBasket = async (id) => {
    console.log(id);
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/cart/addToCart/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            customer_id: userInfo?.customer_id,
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
    } catch (error) {
      console.log("addBasket  " + error);
    }
  };
  const takipet = async (id) => {
    try {
      console.log("takip ettiklerim");
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/customer/sub`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            seller_id: id,
            customer_id: userInfo?.customer_id,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result) {
        // Alert.alert("Yapı Sepeti", "Satıcı Takip Ediyorsunuz.");
        console.log(result);
      }
    } catch (error) {
      console.log("takipci listesi  " + error);
    }
  };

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
          Yorumlarım
        </Text>
        <Text></Text>
      </LinearGradient>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={control === "product" ? styles.buttonone : styles.buttonsecond}
          onPress={() => setControl("product")}
        >
          <Text
            style={
              control === "product"
                ? styles.buttontextone
                : styles.buttontextsecond
            }
          >
            Ürün Yorumlarım
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={control === "seller" ? styles.buttonone : styles.buttonsecond}
          onPress={() => setControl("seller")}
        >
          <Text
            style={
              control === "seller"
                ? styles.buttontextone
                : styles.buttontextsecond
            }
          >
            Satıcı Yorumlarım
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.butongroup}>
        <TouchableOpacity
          onPress={() => setFilter("notreviewed")}
          style={styles.hızlıfiltre}
        >
          <Text
            style={{
              color: filter === "notreviewed" ? "#ff6000" : "#333333",
              fontWeight: "500",
            }}
          >
            Değerlendir
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setFilter("confirmed")}
          style={styles.hızlıfiltre}
        >
          <Text
            style={{
              color: filter === "confirmed" ? "#ff6000" : "#333333",
              fontWeight: "500",
            }}
          >
            Değerlendirdiklerim
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setFilter("deleted")}
          style={styles.hızlıfiltre}
        >
          <Text
            style={{
              color: filter === "deleted" ? "#ff6000" : "#333333",
              fontWeight: "500",
            }}
          >
            Sildiklerim
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.body}>
        <View
          style={{
            marginBottom: 20,
            padding: 10,
          }}
        >
          {filter === "notreviewed" &&
            (!allisLoading ? (
              allyorumlarim[0] !== undefined ? (
                allyorumlarim.map((item, index) => (
                  <View key={index}>
                    <View style={styles.cardone}>
                      <Image
                        source={{ uri: item.image }}
                        // source={require("../../assets/image/home/superfiyat1.jpeg")}
                        resizeMode="stretch"
                        style={{
                          width: 65,
                          height: 65,
                          borderRadius: 10,
                          marginRight: 10,
                        }}
                      />
                      {control === "product" ? (
                        <View style={styles.cardbody}>
                          {/* <Text numberOfLines={1} style={styles.headertext}>
                        {item.manufacturer_name}
                      </Text> */}
                          <Text numberOfLines={2} style={styles.productname}>
                            {item.product_name}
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
                                  style={[
                                    styles.starIcon,
                                    { tintColor: "#FFD700" },
                                  ]}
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
                            <Text>{item.total_rating}</Text>
                          </View>
                        </View>
                      ) : (
                        <View style={styles.cardbody}>
                          <Text numberOfLines={1} style={styles.headertext}>
                            {item.company}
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
                                  style={[
                                    styles.starIcon,
                                    { tintColor: "#FFD700" },
                                  ]}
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
                          </View>
                        </View>
                      )}
                      {control === "product" ? (
                        <View
                          style={{
                            position: "absolute",
                            bottom: 10,
                            right: 10,
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <TouchableOpacity
                            onPress={() =>
                              setUrundegerlendir(true) || setModalitem(item)
                            }
                            style={styles.urundegerlendirbutton}
                          >
                            <Image
                              source={require("../../assets/icons/text.png")}
                              resizeMode="stretch"
                              style={{
                                width: 20,
                                height: 20,
                                tintColor: "#fff",
                                marginRight: 5,
                              }}
                            />
                            <Text style={styles.buttontextone}>
                              Değerlendir
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => addBasket(item.product_id)}
                            style={[
                              styles.urundegerlendirbutton,
                              { backgroundColor: "#ff6000" },
                            ]}
                          >
                            <Image
                              source={require("../../assets/icons/musteripaneli/add_to_basket.png")}
                              resizeMode="stretch"
                              style={{
                                width: 20,
                                height: 20,
                                tintColor: "#fff",
                                marginRight: 5,
                              }}
                            />
                            <Text style={styles.buttontextone}>
                              Sepete Ekle
                            </Text>
                          </TouchableOpacity>
                        </View>
                      ) : (
                        <View
                          style={{
                            position: "absolute",
                            bottom: 10,
                            right: 10,
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <TouchableOpacity
                            onPress={() =>
                              setUrundegerlendir(true) || setModalitem(item)
                            }
                            style={styles.urundegerlendirbutton}
                          >
                            <Image
                              source={require("../../assets/icons/text.png")}
                              resizeMode="stretch"
                              style={{
                                width: 20,
                                height: 20,
                                tintColor: "#fff",
                                marginRight: 5,
                              }}
                            />
                            <Text style={styles.buttontextone}>
                              Değerlendir
                            </Text>
                          </TouchableOpacity>

                          <LinearGradient
                            colors={["#Ff4242", "#CE2EC6"]}
                            style={[styles.buttongradient, { width: 130 }]}
                            start={{ x: 0, y: 0.5 }}
                            end={{ x: 1, y: 0.5 }}
                          >
                            <TouchableOpacity
                              onPress={() => takipet(item.seller_id)}
                              // style={styles.urundegerlendirbutton}
                              style={{
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <Image
                                source={require("../../assets/icons/favorite.png")}
                                resizeMode="stretch"
                                style={{
                                  width: 20,
                                  height: 20,
                                  tintColor: "#fff",
                                  marginRight: 5,
                                }}
                              />
                              <Text style={styles.buttontextone}>Takip Et</Text>
                            </TouchableOpacity>
                          </LinearGradient>
                        </View>
                      )}
                    </View>
                  </View>
                ))
              ) : (
                <View
                  style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    height: 300,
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
                }}
              >
                <Image
                  source={require("../../assets/animated/loading.gif")}
                  style={{ width: 120, height: 120 }}
                />
              </View>
            ))}
          {filter === "confirmed" &&
            (!allisLoading ? (
              allyorumlarim[0] !== undefined ? (
                allyorumlarim.map((item, index) => (
                  <View key={index} style={styles.cardcontainer}>
                    <View style={styles.card}>
                      <Image
                        // source={require("../../assets/image/home/superfiyat1.jpeg")}
                        source={{ uri: item.image }}
                        resizeMode="stretch"
                        style={{
                          width: 65,
                          height: 65,
                          borderRadius: 10,
                          marginRight: 2,
                        }}
                      />

                      {control === "product" ? (
                        <View style={styles.cardbody}>
                          <Text numberOfLines={2} style={styles.headertext}>
                            {item.manufacturer_name}
                          </Text>
                          <Text numberOfLines={1}>{item.product_name}</Text>
                          <View style={styles.star}>
                            <Stars
                              default={item.rate}
                              count={5}
                              half={false}
                              starSize={50}
                              disabled={true}
                              fullStar={
                                <Image
                                  source={require("../../assets/icons/star.png")}
                                  resizeMode="stretch"
                                  style={[
                                    styles.starIcon,
                                    { tintColor: "#FFD700" },
                                  ]}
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
                            <Text style={{ color: "#333333" }}>
                              {item.rating}
                            </Text>
                          </View>
                          <Text numberOfLines={2} style={styles.yorumtext}>
                            {item.review}
                          </Text>
                        </View>
                      ) : (
                        <View style={styles.cardbody}>
                          <Text numberOfLines={2} style={styles.headertext}>
                            {item.seller_name}
                          </Text>
                          <View style={styles.star}>
                            <Stars
                              default={item.rate}
                              count={5}
                              half={false}
                              starSize={50}
                              disabled={true}
                              fullStar={
                                <Image
                                  source={require("../../assets/icons/star.png")}
                                  resizeMode="stretch"
                                  style={[
                                    styles.starIcon,
                                    { tintColor: "#FFD700" },
                                  ]}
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
                            <Text style={{ color: "#333333" }}>
                              {item.rating}
                            </Text>
                          </View>
                          <Text numberOfLines={2} style={styles.yorumtext}>
                            {item.review}
                          </Text>
                        </View>
                      )}
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        margin: 15,
                      }}
                    >
                      <Text style={{ color: "grey" }}>{item.createdat}</Text>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <TouchableOpacity
                          onPress={() =>
                            setUrundegerlendir(true) || setModalitem(item)
                          }
                          style={{
                            padding: 10,
                            backgroundColor: "#3AADFC",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 10,
                            marginRight: 5,
                          }}
                        >
                          <Image
                            source={require("../../assets/icons/duzenle.png")}
                            resizeMode="stretch"
                            style={{
                              width: 20,
                              height: 20,

                              tintColor: "#fff",
                            }}
                          />
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => deleteReview(item)}
                          style={{
                            padding: 10,
                            backgroundColor: "#Ff4242",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 10,
                          }}
                        >
                          <Image
                            source={require("../../assets/icons/sil.png")}
                            resizeMode="stretch"
                            style={{
                              width: 20,
                              height: 20,

                              tintColor: "#fff",
                            }}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                ))
              ) : (
                <View
                  style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    height: 300,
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
                }}
              >
                <Image
                  source={require("../../assets/animated/loading.gif")}
                  style={{ width: 120, height: 120 }}
                />
              </View>
            ))}
          {filter === "deleted" &&
            (!allisLoading ? (
              allyorumlarim[0] !== undefined ? (
                allyorumlarim.map((item, index) => (
                  <View key={index} style={styles.cardcontainer}>
                    <View style={styles.cardthree}>
                      <Image
                        source={{ uri: item.image }}
                        resizeMode="stretch"
                        style={{
                          width: 65,
                          height: 65,
                          borderRadius: 10,
                          marginRight: 10,
                        }}
                      />

                      {control === "product" ? (
                        <View style={styles.cardbody}>
                          <Text numberOfLines={2} style={styles.headertext}>
                            {item.product_name}
                          </Text>

                          <View style={styles.star}>
                            <Stars
                              default={item.rate}
                              count={5}
                              half={false}
                              starSize={50}
                              disabled={true}
                              fullStar={
                                <Image
                                  source={require("../../assets/icons/star.png")}
                                  resizeMode="stretch"
                                  style={[
                                    styles.starIcon,
                                    { tintColor: "#FFD700" },
                                  ]}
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
                            <Text style={{ color: "#333333" }}>
                              {item.rating}
                            </Text>
                          </View>
                          <Text numberOfLines={2} style={styles.yorumtext}>
                            {item.review}
                          </Text>
                        </View>
                      ) : (
                        <View style={styles.cardbody}>
                          <Text numberOfLines={1} style={styles.headertext}>
                            {item.seller_name}
                          </Text>

                          <View style={styles.star}>
                            <Stars
                              default={item.rate}
                              count={5}
                              half={false}
                              starSize={50}
                              disabled={true}
                              fullStar={
                                <Image
                                  source={require("../../assets/icons/star.png")}
                                  resizeMode="stretch"
                                  style={[
                                    styles.starIcon,
                                    { tintColor: "#FFD700" },
                                  ]}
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
                          </View>
                          <Text numberOfLines={1}>{item.review}</Text>
                        </View>
                      )}
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        margin: 10,
                      }}
                    >
                      <Text style={{ color: "grey" }}>{item.createdat}</Text>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <TouchableOpacity
                          onPress={() =>
                            setUrundegerlendir(true) || setModalitem(item)
                          }
                          style={{
                            padding: 10,
                            backgroundColor: "#3AADFC",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 10,
                            marginRight: 5,
                          }}
                        >
                          <Image
                            source={require("../../assets/icons/duzenle.png")}
                            resizeMode="stretch"
                            style={{
                              width: 20,
                              height: 20,

                              tintColor: "#fff",
                            }}
                          />
                        </TouchableOpacity>
                        <LinearGradient
                          colors={["#28E884", "#28A884"]}
                          style={{
                            alignSelf: "center",
                            width: 120,
                            alignItems: "center",
                            borderRadius: 10,
                            shadowColor: "#000",
                            shadowOffset: {
                              width: 0,
                              height: 3,
                            },
                            shadowOpacity: 0.29,
                            shadowRadius: 4.65,

                            elevation: 7,
                            padding: 11,
                          }}
                          start={{ x: 0, y: 0.5 }}
                          end={{ x: 1, y: 0.5 }}
                        >
                          <TouchableOpacity
                            onPress={() =>
                              setUrundegerlendir(true) || setModalitem(item)
                            }
                          >
                            {isLoading ? (
                              <ActivityIndicator size="small" color="#fff" />
                            ) : (
                              <Text
                                style={{
                                  fontSize: 14,
                                  color: "#fff",
                                  fontWeight: "bold",
                                }}
                              >
                                Tekrar Yayınla
                              </Text>
                            )}
                          </TouchableOpacity>
                        </LinearGradient>
                      </View>
                    </View>
                  </View>
                ))
              ) : (
                <View
                  style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    height: 300,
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
                }}
              >
                <Image
                  source={require("../../assets/animated/loading.gif")}
                  style={{ width: 120, height: 120 }}
                />
              </View>
            ))}
        </View>
        {/* ürün değerlendir */}
        <Modal
          animationType="fade"
          transparent={true}
          visible={degerlendirmodal}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setUrundegerlendir(!degerlendirmodal);
          }}
        >
          <View style={styles.centeredView}>
            {control === "product" ? (
              <View style={styles.firstmodalView}>
                <View style={[styles.flex, { width: "80%" }]}>
                  <Image
                    // source={require("../../assets/image/home/superfiyat1.jpeg")}
                    source={{ uri: modalItem && modalItem.image }}
                    resizeMode="stretch"
                    style={{
                      width: 85,
                      height: 85,
                      borderRadius: 10,
                      marginRight: 2,
                    }}
                  />
                  <View style={{ marginLeft: 10 }}>
                    <Text style={styles.urunadı}>
                      {modalItem && modalItem.product_name}
                    </Text>
                    <View style={styles.starmodal}>
                      <Stars
                        default={modalItem && modalItem.rating}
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
                      <Text>{modalItem && modalItem.rating}</Text>
                    </View>
                  </View>
                </View>
                <View style={{ marginTop: 20 }}>
                  <Text
                    style={[
                      styles.urunadı,
                      {
                        alignSelf: "center",
                        textAlign: "center",
                        marginBottom: 10,
                      },
                    ]}
                  >
                    Ürünü aşağıdan puanlayabilir ve yorum yazabilirsiniz.
                  </Text>
                  <View
                    style={[
                      styles.starmodal,
                      { alignSelf: "center", marginBottom: 20 },
                    ]}
                  >
                    <Stars
                      default={1}
                      update={(val) => {
                        setStarrate(val);
                      }}
                      count={5}
                      half={false}
                      starSize={50}
                      fullStar={
                        <Image
                          source={require("../../assets/icons/star.png")}
                          resizeMode="stretch"
                          style={styles.degerlendirstarIconmodalyellow}
                        />
                      }
                      emptyStar={
                        <Image
                          source={require("../../assets/icons/star.png")}
                          resizeMode="stretch"
                          style={styles.degerlendirIconmodal}
                        />
                      }
                      halfStar={
                        <Image
                          source={require("../../assets/icons/star.png")}
                          resizeMode="stretch"
                          style={styles.degerlendirIconmodal}
                        />
                      }
                    />
                  </View>
                  <View
                    style={{
                      backgroundColor: value,
                      borderColor: "lightgrey",
                      borderWidth: 1,
                      borderRadius: 5,
                      marginBottom: 10,
                      width: 300,
                      backgroundColor: "#f5f5f5",
                    }}
                  >
                    <TextInput
                      editable
                      multiline
                      numberOfLines={4}
                      maxLength={40}
                      onChangeText={(text) => onChangeText(text)}
                      value={text}
                      style={{ padding: 10, height: 80, color: "grey" }}
                      placeholder="Diğer müşterilerimizin bu ürün hakkında bilgi almasına yardımcı olabilirisiniz."
                    />
                  </View>
                  <View style={styles.checkboxContainer}>
                    <CheckBox
                      disabled={false}
                      value={isSelected}
                      onValueChange={(newValue) => setSelection(newValue)}
                      style={styles.checkbox}
                      boxType="square"
                      onTintColor={isSelected ? "#ff6000" : "grey"}
                      onCheckColor={isSelected ? "#ff6000" : "grey"}
                    />
                    <Text style={styles.label}>
                      Yorumlarda ismimin gözükmesine ve yorum detaylarının site
                      genelinde kullanılmasına izin veriyorum.Aydınlatma metnine
                      ulaşmak için tıklayınız.
                    </Text>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <LinearGradient
                    colors={["#Ff8431", "#FF4B31"]}
                    style={styles.buttongradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <TouchableOpacity
                      onPress={() => setUrundegerlendir(!degerlendirmodal)}
                    >
                      {isLoading ? (
                        <ActivityIndicator size="small" color="#fff" />
                      ) : (
                        <Text
                          style={{
                            fontSize: 18,
                            color: "#fff",
                            fontWeight: "600",
                          }}
                        >
                          Kapat
                        </Text>
                      )}
                    </TouchableOpacity>
                  </LinearGradient>
                  <LinearGradient
                    colors={["#28E884", "#28A884"]}
                    style={styles.buttongradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <TouchableOpacity
                      // onPress={() => seDegerlendirmeOnaylamodal(true)}
                      onPress={() =>
                        filter === "notreviewed" ? sendReview() : updateReview()
                      }
                    >
                      {isLoading ? (
                        <ActivityIndicator size="small" color="#fff" />
                      ) : (
                        <Text
                          style={{
                            fontSize: 18,
                            color: "#fff",
                            fontWeight: "600",
                          }}
                        >
                          Onayla
                        </Text>
                      )}
                    </TouchableOpacity>
                  </LinearGradient>
                </View>
              </View>
            ) : (
              <View style={styles.firstmodalView}>
                <View style={[styles.flex, { width: "80%" }]}>
                  <Image
                    // source={require("../../assets/image/home/superfiyat1.jpeg")}
                    source={{ uri: modalItem && modalItem.image }}
                    resizeMode="stretch"
                    style={{
                      width: 85,
                      height: 85,
                      borderRadius: 10,
                      marginRight: 2,
                    }}
                  />
                  <View style={{ marginLeft: 10 }}>
                    <Text style={styles.urunadı}>
                      {modalItem && modalItem.company}
                    </Text>
                    <View style={styles.starmodal}>
                      <Stars
                        default={modalItem && modalItem.rating}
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
                      <Text>{modalItem && modalItem.rating}</Text>
                    </View>
                  </View>
                </View>
                <View style={{ marginTop: 20 }}>
                  <Text
                    style={[
                      styles.urunadı,
                      {
                        alignSelf: "center",
                        textAlign: "center",
                        marginBottom: 10,
                        fontWeight: "bold",
                      },
                    ]}
                  >
                    Satıcıyı ve Kargoyu Değerlendiriniz
                  </Text>
                  <View
                    style={[
                      styles.starmodal,
                      { alignSelf: "center", marginBottom: 20 },
                    ]}
                  >
                    <Stars
                      default={1}
                      update={(val) => {
                        setStarrate(val);
                      }}
                      count={5}
                      half={false}
                      starSize={50}
                      fullStar={
                        <Image
                          source={require("../../assets/icons/star.png")}
                          resizeMode="stretch"
                          style={styles.degerlendirstarIconmodalyellow}
                        />
                      }
                      emptyStar={
                        <Image
                          source={require("../../assets/icons/star.png")}
                          resizeMode="stretch"
                          style={styles.degerlendirIconmodal}
                        />
                      }
                    />
                  </View>
                  <View
                    style={{
                      backgroundColor: value,
                      borderColor: "lightgrey",
                      borderWidth: 1,
                      borderRadius: 5,
                      marginBottom: 10,
                      width: 300,
                      backgroundColor: "#f5f5f5",
                    }}
                  >
                    <TextInput
                      editable
                      multiline
                      numberOfLines={4}
                      maxLength={40}
                      onChangeText={(text) => onChangeText(text)}
                      value={text}
                      style={{ padding: 10, height: 80, color: "grey" }}
                      placeholder="Diğer müşterilerimizin bu satıcı hakkında bilgi almasına yardımcı olabilirisiniz."
                    />
                  </View>
                  <View style={styles.checkboxContainer}>
                    <CheckBox
                      disabled={false}
                      value={isSelected}
                      onValueChange={(newValue) => setSelection(newValue)}
                      style={styles.checkbox}
                      boxType="square"
                      onTintColor={isSelected ? "#ff6000" : "grey"}
                      onCheckColor={isSelected ? "#ff6000" : "grey"}
                    />
                    <Text style={styles.label}>
                      Yorumlarda ismimin gözükmesine ve yorum detaylarının site
                      genelinde kullanılmasına izin veriyorum.Aydınlatma metnine
                      ulaşmak için tıklayınız.
                    </Text>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <LinearGradient
                    colors={["#fda13d", "#ff3d4e"]}
                    style={styles.buttongradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <TouchableOpacity
                      onPress={() => takipet(modalItem?.seller_id)}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#fff",
                          fontWeight: "bold",
                        }}
                      >
                        Takip Et
                      </Text>
                    </TouchableOpacity>
                  </LinearGradient>
                  <LinearGradient
                    colors={["#28E884", "#28A884"]}
                    style={styles.buttongradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <TouchableOpacity
                      // onPress={() => seDegerlendirmeOnaylamodal(true)}
                      onPress={() => sendReview()}
                    >
                      {isLoading ? (
                        <ActivityIndicator size="small" color="#fff" />
                      ) : (
                        <Text
                          style={{
                            fontSize: 18,
                            color: "#fff",
                            fontWeight: "600",
                          }}
                        >
                          Onayla
                        </Text>
                      )}
                    </TouchableOpacity>
                  </LinearGradient>
                </View>
              </View>
            )}
          </View>
          <Modal
            animationType="slide"
            transparent={true}
            visible={degerlnedironaylaModal}
            onRequestClose={() => {
              Alert.alert("Modal has been closed.");
              seDegerlendirmeOnaylamodal(!degerlnedironaylaModal);
            }}
          >
            <View style={styles.centeredView}>
              <View style={styles.firstmodalView}>
                <Image
                  source={require("../../assets/icons/account/thanks.png")}
                  resizeMode="stretch"
                  style={{
                    width: 150,
                    height: 65,
                    borderRadius: 10,
                    marginRight: 2,
                  }}
                />
                <Text
                  style={{ marginTop: 20, textAlign: "center", lineHeight: 25 }}
                >
                  Diğer müşterilerimizin bu ürün hakkında bilgi almasına katkı
                  sağladığınız için teşekkür ederiz.
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <LinearGradient
                    colors={["#fda13d", "#ff3d4e"]}
                    style={styles.buttongradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <Pressable
                      onPress={() =>
                        seDegerlendirmeOnaylamodal(!degerlnedironaylaModal) ||
                        setUrundegerlendir(false)
                      }
                    >
                      <Text
                        style={{
                          color: "#fff",
                          fontSize: 18,
                          fontWeight: "700",
                        }}
                      >
                        Kapat
                      </Text>
                    </Pressable>
                  </LinearGradient>
                </View>
              </View>
            </View>
          </Modal>
        </Modal>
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
  butongroup: {
    margin: 15,
    padding: 15,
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
  btntext: {
    fontWeight: "bold",
    width: "30%",
  },
  hızlıfiltre: {
    marginRight: 10,
  },
  buttonContainer: {
    height: 50,
    alignSelf: "center",
    width: "95%",
    backgroundColor: "#e6e6e6",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "lightgrey",
  },
  buttonone: {
    backgroundColor: "#ff6000",
    height: 40,
    width: "50%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  buttonsecond: {
    height: 40,
    width: "45%",
    alignItems: "center",
    justifyContent: "center",
  },
  buttontextone: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
  },
  buttontextsecond: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333333",
  },
  body: {
    flex: 1,
    // padding: 15,
  },
  cardone: {
    width: "100%",
    minHeight: 140,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  cardcontainer: {
    width: "100%",
    minHeight: 100,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
    borderRadius: 10,
    marginBottom: 10,
  },
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    padding: 10,
    marginBottom: 10,
  },
  cardthree: {
    width: "100%",
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 10,
  },
  cardbody: {
    width: "70%",
  },
  star: {
    flexDirection: "row",
    marginBottom: 5,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  starIcon: {
    tintColor: "darkgrey",
    width: 15,
    height: 15,
    marginRight: 5,
  },
  headertext: {
    fontSize: 14,
    color: "#333333",
    fontWeight: "bold",
    marginBottom: 5,
  },
  yorumtext: {
    color: "grey",
  },
  flex: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    marginBottom: 5,
  },
  urundegerlendirbutton: {
    padding: 10,
    backgroundColor: "#BC2DFF",

    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    margin: 5,
  },
  sildiklerimbuton: {
    position: "absolute",
    bottom: 10,
    right: 0,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  firstmodalView: {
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
  starmodal: {
    flexDirection: "row",
    marginBottom: 5,
  },
  starIconmodal: {
    tintColor: "darkgrey",
    width: 15,
    height: 15,
    marginRight: 5,
  },
  degerlendirIconmodal: {
    tintColor: "darkgrey",
    width: 25,
    height: 25,
    marginRight: 5,
  },
  degerlendirstarIconmodalyellow: {
    tintColor: "darkgrey",
    width: 25,
    height: 25,
    marginRight: 5,
    tintColor: "#FFD700",
  },
  buttongradient: {
    alignSelf: "center",
    width: 100,
    alignItems: "center",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
    padding: 10,
    margin: 10,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  checkbox: {
    marginBottom: 10,
    width: 20,
    height: 20,
    marginRight: 5,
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
  productname: {
    color: "#333333",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
  },
});

export default YorumlarimScreen;
