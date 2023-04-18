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
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Tooltip from "react-native-walkthrough-tooltip";
import CheckBox from "@react-native-community/checkbox";
import { AuthContext } from "../../context/AuthContext";

const YorumlarimScreen = () => {
  const [control, setControl] = useState("product");
  const [filter, setFilter] = useState(1);
  const [toolTipVisible, setToolTipVisible] = useState(false);
  const [toolTipVisibletwo, setToolTipVisibletwo] = useState(false);
  const [toolTipVisiblethird, setToolTipVisiblethird] = useState(false);
  const [degerlendirmodal, setUrundegerlendir] = useState(false);
  const [degerlnedironaylaModal, seDegerlendirmeOnaylamodal] = useState(false);

  const [value, setValue] = useState("");
  const [text, onChangeText] = useState("");
  const [isSelected, setSelection] = useState(false);
  const { userInfo } = useContext(AuthContext);
  const [allyorumlarim, setAllyorumlarim] = useState([]);

  const getAllyorumlarim = async () => {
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
        setAllyorumlarim(result);
      } else {
        setAllyorumlarim([]);
      }
    } catch (error) {
      console.log("getAllyorumlarim " + error);
    }
  };

  useEffect(() => {
    getAllyorumlarim();
  }, [control, filter]);

  console.log(allyorumlarim);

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
            onPress={() => setFilter(1)}
            style={styles.hızlıfiltre}
          >
            <Text style={{ color: filter === 1 ? "#ff6000" : "#252525" }}>
              Değerlendir
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter(2)}
            style={styles.hızlıfiltre}
          >
            <Text style={{ color: filter === 2 ? "#ff6000" : "#252525" }}>
              Onaylananlar
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter(3)}
            style={styles.hızlıfiltre}
          >
            <Text style={{ color: filter === 3 ? "#ff6000" : "#252525" }}>
              Sildiklerim
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <ScrollView style={styles.body}>
        {filter === 1 && (
          <View>
            <View style={styles.cardone}>
              <Image
                source={require("../../assets/image/home/superfiyat1.jpeg")}
                resizeMode="stretch"
                style={{
                  width: 65,
                  height: 65,
                  borderRadius: 10,
                  marginRight: 10,
                }}
              />
              <View style={styles.cardbody}>
                <Text numberOfLines={1} style={styles.headertext}>
                  Hikoki
                </Text>
                <Text numberOfLines={1}>
                  Hikoki WH18DD 18V/5Ah. 140Nm Kömür...
                </Text>
                <View style={styles.star}>
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon]}
                  />
                </View>
              </View>
              <TouchableOpacity
                onPress={() => setUrundegerlendir(true)}
                style={styles.urundegerlendirbutton}
              >
                <Text style={styles.buttontextone}>Ürünü Değerlendir</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.cardone}>
              <Image
                source={require("../../assets/image/home/superfiyat1.jpeg")}
                resizeMode="stretch"
                style={{
                  width: 65,
                  height: 65,
                  borderRadius: 10,
                  marginRight: 10,
                }}
              />
              <View style={styles.cardbody}>
                <Text numberOfLines={1} style={styles.headertext}>
                  Hikoki
                </Text>
                <Text numberOfLines={1}>
                  Hikoki WH18DD 18V/5Ah. 140Nm Kömür...
                </Text>
                <View style={styles.star}>
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon]}
                  />
                </View>
              </View>
              <TouchableOpacity
                onPress={() => setUrundegerlendir(true)}
                style={styles.urundegerlendirbutton}
              >
                <Text style={styles.buttontextone}>Ürünü Değerlendir</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.cardone}>
              <Image
                source={require("../../assets/image/home/superfiyat1.jpeg")}
                resizeMode="stretch"
                style={{
                  width: 65,
                  height: 65,
                  borderRadius: 10,
                  marginRight: 10,
                }}
              />
              <View style={styles.cardbody}>
                <Text numberOfLines={1} style={styles.headertext}>
                  Hikoki
                </Text>
                <Text numberOfLines={1}>
                  Hikoki WH18DD 18V/5Ah. 140Nm Kömür...
                </Text>
                <View style={styles.star}>
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon]}
                  />
                </View>
              </View>
              <TouchableOpacity style={styles.urundegerlendirbutton}>
                <Text style={styles.buttontextone}>Ürünü Değerlendir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        {filter === 2 && (
          <View>
            <View style={styles.card}>
              <Image
                source={require("../../assets/image/home/superfiyat1.jpeg")}
                resizeMode="stretch"
                style={{
                  width: 65,
                  height: 65,
                  borderRadius: 10,
                  marginRight: 2,
                }}
              />
              <View style={styles.cardbody}>
                <Text numberOfLines={1} style={styles.headertext}>
                  Hikoki
                </Text>
                <Text numberOfLines={1}>
                  Hikoki WH18DD 18V/5Ah. 140Nm Kömür...
                </Text>
                <View style={styles.star}>
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon]}
                  />
                </View>
                <Text numberOfLines={2} style={styles.yorumtext}>
                  Çok hızlı çok memnun kaldım,takip etmeye başladım başarılı bir
                  satıcı.
                </Text>
              </View>

              <Tooltip
                animated={true}
                arrowSize={{ width: 16, height: 0 }}
                backgroundColor="rgba(0,0,0,0.5)"
                isVisible={toolTipVisible}
                contentStyle={{ width: 100, height: 60, padding: 10 }}
                content={
                  <View style={styles.tooltip}>
                    <TouchableOpacity style={styles.flex}>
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
                    <TouchableOpacity style={styles.flex}>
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
            <View style={styles.card}>
              <Image
                source={require("../../assets/image/home/superfiyat1.jpeg")}
                resizeMode="stretch"
                style={{
                  width: 65,
                  height: 65,
                  borderRadius: 10,
                  marginRight: 2,
                }}
              />
              <View style={styles.cardbody}>
                <Text numberOfLines={1} style={styles.headertext}>
                  Hikoki
                </Text>
                <Text numberOfLines={1}>
                  Hikoki WH18DD 18V/5Ah. 140Nm Kömür...
                </Text>
                <View style={styles.star}>
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon]}
                  />
                </View>
                <Text numberOfLines={2} style={styles.yorumtext}>
                  Çok hızlı çok memnun kaldım,takip etmeye başladım başarılı bir
                  satıcı.
                </Text>
              </View>

              <Tooltip
                animated={true}
                arrowSize={{ width: 16, height: 0 }}
                backgroundColor="rgba(0,0,0,0.5)"
                isVisible={toolTipVisibletwo}
                contentStyle={{ width: 100, height: 60, padding: 10 }}
                content={
                  <View style={styles.tooltip}>
                    <TouchableOpacity style={styles.flex}>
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
                    <TouchableOpacity style={styles.flex}>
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
                onClose={() => setToolTipVisibletwo(false)}
              >
                <Pressable onPress={() => setToolTipVisibletwo(true)}>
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
            <View style={styles.card}>
              <Image
                source={require("../../assets/image/home/superfiyat1.jpeg")}
                resizeMode="stretch"
                style={{
                  width: 65,
                  height: 65,
                  borderRadius: 10,
                  marginRight: 2,
                }}
              />
              <View style={styles.cardbody}>
                <Text numberOfLines={1} style={styles.headertext}>
                  Hikoki
                </Text>
                <Text numberOfLines={1}>
                  Hikoki WH18DD 18V/5Ah. 140Nm Kömür...
                </Text>
                <View style={styles.star}>
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon]}
                  />
                </View>
                <Text numberOfLines={2} style={styles.yorumtext}>
                  Çok hızlı çok memnun kaldım,takip etmeye başladım başarılı bir
                  satıcı.
                </Text>
              </View>

              <Tooltip
                animated={true}
                arrowSize={{ width: 16, height: 0 }}
                backgroundColor="rgba(0,0,0,0.5)"
                isVisible={toolTipVisiblethird}
                contentStyle={{ width: 100, height: 60, padding: 10 }}
                content={
                  <View style={styles.tooltip}>
                    <TouchableOpacity style={styles.flex}>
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
                    <TouchableOpacity style={styles.flex}>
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
                onClose={() => setToolTipVisiblethird(false)}
              >
                <Pressable onPress={() => setToolTipVisiblethird(true)}>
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
          </View>
        )}
        {filter === 3 && (
          <View>
            <View style={styles.cardthree}>
              <Image
                source={require("../../assets/image/home/superfiyat1.jpeg")}
                resizeMode="stretch"
                style={{
                  width: 65,
                  height: 65,
                  borderRadius: 10,
                  marginRight: 10,
                }}
              />
              <View style={styles.cardbody}>
                <Text numberOfLines={1} style={styles.headertext}>
                  Hikoki
                </Text>
                <Text numberOfLines={1}>
                  Hikoki WH18DD 18V/5Ah. 140Nm Kömür...
                </Text>
                <View style={styles.star}>
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon]}
                  />
                </View>
              </View>
              <TouchableOpacity style={styles.sildiklerimbuton}>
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
            <View style={styles.cardthree}>
              <Image
                source={require("../../assets/image/home/superfiyat1.jpeg")}
                resizeMode="stretch"
                style={{
                  width: 65,
                  height: 65,
                  borderRadius: 10,
                  marginRight: 10,
                }}
              />
              <View style={styles.cardbody}>
                <Text numberOfLines={1} style={styles.headertext}>
                  Hikoki
                </Text>
                <Text numberOfLines={1}>
                  Hikoki WH18DD 18V/5Ah. 140Nm Kömür...
                </Text>
                <View style={styles.star}>
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon]}
                  />
                </View>
              </View>
              <TouchableOpacity style={styles.sildiklerimbuton}>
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
            <View style={styles.cardthree}>
              <Image
                source={require("../../assets/image/home/superfiyat1.jpeg")}
                resizeMode="stretch"
                style={{
                  width: 65,
                  height: 65,
                  borderRadius: 10,
                  marginRight: 10,
                }}
              />
              <View style={styles.cardbody}>
                <Text numberOfLines={1} style={styles.headertext}>
                  Hikoki
                </Text>
                <Text numberOfLines={1}>
                  Hikoki WH18DD 18V/5Ah. 140Nm Kömür...
                </Text>
                <View style={styles.star}>
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#FFD700" }]}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon]}
                  />
                </View>
              </View>
              <TouchableOpacity style={styles.sildiklerimbuton}>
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
        )}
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
            <View style={styles.firstmodalView}>
              <View style={[styles.flex, { width: "80%" }]}>
                <Image
                  source={require("../../assets/image/home/superfiyat1.jpeg")}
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
                    BOSCH GSH 501 DARBELİ KIRICI 1100W 160Rpm 40Db
                  </Text>
                  <View style={styles.starmodal}>
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[styles.starIconmodal, { tintColor: "#ffd700" }]}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[styles.starIconmodal, { tintColor: "#ffd700" }]}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[styles.starIconmodal, { tintColor: "#ffd700" }]}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={styles.starIconmodal}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={styles.starIconmodal}
                    />
                    <Text>3.0</Text>
                  </View>
                  <Text style={styles.urunadı}>10.900,00 TL</Text>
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
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={styles.starIconmodal}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={styles.starIconmodal}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={styles.starIconmodal}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={styles.starIconmodal}
                  />
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={styles.starIconmodal}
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
                    onPress={() => seDegerlendirmeOnaylamodal(true)}
                  >
                    <Text
                      style={{ fontSize: 18, color: "#fff", fontWeight: "600" }}
                    >
                      Onayla
                    </Text>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            </View>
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
  card: {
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
    justifyContent: "space-between",
    padding: 10,
    borderRadius: 5,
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
  buttongradient: {
    alignSelf: "center",
    width: 100,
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
