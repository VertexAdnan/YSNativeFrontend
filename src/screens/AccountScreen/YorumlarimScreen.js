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
import Tooltip from "react-native-walkthrough-tooltip";
import CheckBox from "@react-native-community/checkbox";
import { AuthContext } from "../../context/AuthContext";
import Stars from "react-native-stars";

const YorumlarimScreen = () => {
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

  // console.log(userInfo.customer_id)

  const getAllyorumlarim = async () => {
    setAllisloading(true);
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/review/get?type=${control}&status=${filter}&customer_id=3356`,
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
            `https://webv1.yapisepeti.com.tr/review/addtoproduct/?customer_id=3356`,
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
            `https://webv1.yapisepeti.com.tr/review/addtoseller/?customer_id=3356`,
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
            `https://webv1.yapisepeti.com.tr/review/updateproduct/?customer_id=3356`,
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
            `https://webv1.yapisepeti.com.tr/review/updateseller/?customer_id=3356`,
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
          `https://webv1.yapisepeti.com.tr/review/deleteproduct/?customer_id=3356`,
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
          `https://webv1.yapisepeti.com.tr/review/deleteseller/?customer_id=3356`,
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
    // review/deleteseller POST
    // request:{
    // 	review_id,
    // 	seller_id
    // }
    // review/deleteproduct POST
    // request:{
    // 	review_id,
    // 	product_id
    // }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#ff3d4e"]}
        style={styles.gradient}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
          Değerlendirmelerim
        </Text>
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
        <Text style={styles.btntext}>Hızlı Filitre</Text>
        <ScrollView
          pagingEnabled={false}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <TouchableOpacity
            onPress={() => setFilter("notreviewed")}
            style={styles.hızlıfiltre}
          >
            <Text
              style={{
                color: filter === "notreviewed" ? "#ff6000" : "#252525",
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
                color: filter === "confirmed" ? "#ff6000" : "#252525",
              }}
            >
              Onaylananlar
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter("deleted")}
            style={styles.hızlıfiltre}
          >
            <Text
              style={{ color: filter === "deleted" ? "#ff6000" : "#252525" }}
            >
              Sildiklerim
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <ScrollView style={styles.body}>
        {filter === "notreviewed" &&
          (!allisLoading ? (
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
                      <Text numberOfLines={1} style={styles.headertext}>
                        {item.manufacturer_name}
                      </Text>
                      <Text numberOfLines={2}>{item.product_name}</Text>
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

                  <TouchableOpacity
                    onPress={() =>
                      setUrundegerlendir(true) || setModalitem(item)
                    }
                    style={styles.urundegerlendirbutton}
                  >
                    <Text style={styles.buttontextone}>
                      {control === "product"
                        ? "Ürünü Değerlendir"
                        : "Satıcıyı Değerlendir"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                flex: 1,
              }}
            >
              <ActivityIndicator size="large" color="#ff6000" />
            </View>
          ))}
        {filter === "confirmed" &&
          (!allisLoading ? (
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
                      <Text numberOfLines={1} style={styles.headertext}>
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
                          default={2}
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
                      <Text numberOfLines={2} style={styles.yorumtext}>
                        {item.review}
                      </Text>
                    </View>
                  )}

                  <Tooltip
                    animated={true}
                    arrowSize={{ width: 16, height: 0 }}
                    backgroundColor="rgba(0,0,0,0.5)"
                    isVisible={toolTipVisible}
                    contentStyle={{ width: 100, height: 60, padding: 10 }}
                    content={
                      <View style={styles.tooltip}>
                        <TouchableOpacity
                          onPress={() =>
                            setUrundegerlendir(true) ||
                            setModalitem(item) ||
                            setToolTipVisible(false)
                          }
                          style={styles.flex}
                        >
                          <Image
                            source={require("../../assets/icons/note.png")}
                            resizeMode="contain"
                            style={{
                              width: 15,
                              height: 15,
                              marginRight: 10,
                              tintColor: "grey",
                            }}
                          />
                          <Text>Düzenle</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => deleteReview(item)}
                          style={styles.flex}
                        >
                          <Image
                            source={require("../../assets/icons/delete.png")}
                            resizeMode="contain"
                            style={{
                              width: 15,
                              height: 20,
                              marginRight: 10,
                              tintColor: "grey",
                            }}
                          />
                          <Text>Sil</Text>
                        </TouchableOpacity>
                      </View>
                    }
                    placement="bottom"
                    onClose={() => setToolTipVisible(false)}
                  >
                    <Pressable onPress={() => setToolTipVisible(true)}>
                      <Image
                        source={require("../../assets/icons/menu.png")}
                        resizeMode="stretch"
                        style={{
                          width: 20,
                          height: 20,
                        }}
                      />
                    </Pressable>
                  </Tooltip>
                </View>
                <Text style={{ color: "grey", margin: 5 }}>
                  Yorum Tarihi: {item.createdat}
                </Text>
              </View>
            ))
          ) : (
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                flex: 1,
              }}
            >
              <ActivityIndicator size="large" color="#ff6000" />
            </View>
          ))}
        {filter === "deleted" &&
          (!allisLoading ? (
            allyorumlarim.map((item, index) => (
              <View key={index}>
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
                      <Text numberOfLines={1} style={styles.headertext}>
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

                  <TouchableOpacity
                    onPress={() =>
                      setUrundegerlendir(true) || setModalitem(item)
                    }
                    style={styles.sildiklerimbuton}
                  >
                    <Image
                      source={require("../../assets/icons/note.png")}
                      resizeMode="contain"
                      style={{
                        width: 25,
                        height: 25,
                        marginRight: 10,
                        tintColor: "#ff6000",
                      }}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                flex: 1,
              }}
            >
              <ActivityIndicator size="large" color="#ff6000" />
            </View>
          ))}
        {/* ürün değerlendir */}
        <Modal
          animationType="slide"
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
                    colors={["#2fac66", "#009640"]}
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
                    <TouchableOpacity>
                      {isLoading ? (
                        <ActivityIndicator size="small" color="#fff" />
                      ) : (
                        <Text
                          style={{
                            fontSize: 18,
                            color: "#fff",
                            fontWeight: "bold",
                          }}
                        >
                          Takip Et
                        </Text>
                      )}
                    </TouchableOpacity>
                  </LinearGradient>
                  <LinearGradient
                    colors={["#2fac66", "#009640"]}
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
    justifyContent: "center",
    padding: 15,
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
    borderRadius: 5,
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
    width: 350,
    backgroundColor: "#fff",
    borderRadius: 5,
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
    fontSize: 16,
    fontWeight: "500",
    color: "#fff",
  },
  buttontextsecond: {
    fontSize: 16,
    fontWeight: "500",
    color: "#252525",
  },
  body: {
    flex: 1,
    padding: 15,
  },
  cardone: {
    width: "100%",
    height: 120,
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
    borderRadius: 5,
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
    borderRadius: 5,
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
    height: 100,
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
    borderRadius: 5,
    marginBottom: 10,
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
    color: "#252525",
    fontWeight: "bold",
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
    backgroundColor: "#ff6000",
    position: "absolute",
    bottom: 10,
    right: 10,
    borderRadius: 5,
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
    marginTop: 22,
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
    // width: 100,
    alignItems: "center",
    borderRadius: 5,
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
});

export default YorumlarimScreen;
