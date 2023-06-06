import React, { useEffect, useState, useContext } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Modal,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Stars from "react-native-stars";
import { AuthContext } from "../../context/AuthContext";
import CheckBox from "@react-native-community/checkbox";

const hizlifiltre = [
  { label: "İptallerim", value: 0 },
  { label: "İade edildi", value: 1 },
  { label: "İade onaylandı ", value: 2 },
  { label: "İade onay bekliyor", value: 4 },
  { label: "İade reddedildi", value: 5 },
  { label: "İade itilaflı reddedildi", value: 6 },
];

const IadelerimScreen = ({ navigation }) => {
  const [modalDetay, setModalDetay] = useState(false);
  const [modalOdemedurum, setOdememodaldurum] = useState(false);
  const [iadecontrol, setIadecontrol] = useState(0);
  const [saticiyasor, setSaticiyasor] = useState(false);
  const [text, onChangeText] = useState("");
  const [value, setValue] = useState("");
  const [onaylaModal, setOnaylamodal] = useState(false);
  const [filtre, setFiltre] = useState(0);
  const [alttagid, setAlttagid] = useState("");
  const [detay, setDetay] = useState([]);
  const [degerlendirmodal, setUrundegerlendir] = useState(false);
  const [degerlnedironaylaModal, seDegerlendirmeOnaylamodal] = useState(false);
  const [modalItem, setModalitem] = useState(null);
  const [isSelected, setSelection] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  const [starrate, setStarrate] = useState(0);
  const { userInfo } = useContext(AuthContext);
  // const customer_id = 3356;
  const customer_id = userInfo?.customer_id;

  // const [urunInfo, setUruninfo] = useState([]);

  const [filteredData, setFilteredData] = useState([]);
  const handleFilter = (statusId) => {
    const filtered =
      statusId === ""
        ? returnData
        : returnData.filter((item) => item.status.includes(statusId));

    setFilteredData(filtered);
  };

  // tek bir iade için state kontrolu
  const [modalData, setModalData] = useState(null); // Modal için veri state'i

  // listeyi getirmek için
  const [returnData, setReturnData] = useState([]);

  // ---İPTAL VE İADE DETAY---
  // -------------------------
  // https://webv1.yapisepeti.com.tr/order/cancelreturns/123456789?customer_id=3356 [GET]

  const getReturns = async () => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/order/cancelreturns?customer_id=${customer_id}`,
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
      setReturnData(result);
    } catch (error) {
      console.error(error);
    }
  };

  const getDteay = async (orderid) => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/order/cancelreturns/${orderid}?customer_id=${customer_id}`,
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
      setDetay(result);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getReturns();
  }, []);

  // soru sor alanı açin post işlemi
  const [qa, setQa] = useState([]);
  function postQa() {
    const request = {
      customer_id: { customer_id },
      seller_id: 1,
      message: text,
      product_id: 1, //OPTIONAL
    };
    //  API URL:qa/addquestion
    fetch("https://webv1.yapisepeti.com.tr/qa/addquestion", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        setQa(data);
        onChangeText("");
      })
      .catch((error) => {
        console.error(error);
      });
  }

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
  const sendReview = async () => {
    console.log("send çalıştı");
    if (text === "" && starrate === 0) {
      Alert.alert("Yapı Sepeti", "Lütfen boş alanları doldurunuz!");
    } else {
      setIsloading(true);
      try {
        const response = await fetch(
          `https://webv1.yapisepeti.com.tr/review/addtoproduct/?customer_id=${customer_id}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              product_id: modalItem?.product_id,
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
          onChangeText("");
          setSelection(false)
          setStarrate(0)
        } else {
          Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
          setIsloading(false);
          seDegerlendirmeOnaylamodal(false);
          onChangeText("");
          setSelection(false)
          setStarrate(0)
        }
      } catch (error) {
        setIsloading(false);
        seDegerlendirmeOnaylamodal(false);
        console.log("sendReview  " + error);
        Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
        onChangeText("");
        setSelection(false)
        setStarrate(0)
      }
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
          İptal ve İadeler
        </Text>
        <Text></Text>
      </LinearGradient>
      <View style={styles.butongroup}>
        <View style={styles.hizlifiltrecontainer}>
          <Text style={styles.btntext}>Hızlı Filitre</Text>
        </View>

        <ScrollView
          pagingEnabled={false}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {hizlifiltre.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.hızlıfiltre}
              onPress={() => handleFilter(item.label) || setFiltre(item.value)}
            >
              <Text
                style={{
                  color: filtre === item.value ? "#ff6000" : "#333333",
                  fontWeight: "600",
                }}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <ScrollView style={styles.body}>
        <View
          style={{
            marginBottom: 50,
          }}
        >
          {returnData[0] !== undefined ? (
            filteredData[0] !== undefined ? (
              filteredData.map((data, index) => (
                <View key={index} style={styles.card}>
                  <Pressable
                    style={[styles.cardicerik, styles.flex]}
                    key={data.return_id}
                  >
                    <View style={styles.cardbodyinfo}>
                      <View
                        style={{
                          marginRight: 20,
                          shadowColor: "#000",
                          shadowOffset: {
                            width: 0,
                            height: 3,
                          },
                          shadowOpacity: 0.29,
                          shadowRadius: 4.65,

                          elevation: 7,
                        }}
                      >
                        {data?.images?.map((image, index) => (
                          <Image
                            key={index}
                            source={{ uri: image }}
                            style={[
                              styles.leftimage,
                              { zIndex: 2, marginTop: index === 0 ? 0 : -30 },
                            ]}
                            resizeMode="stretch"
                          />
                        ))}
                        <Image
                          source={require("../../assets/image/home/superfiyat4.jpeg")}
                          style={[
                            styles.leftimage,
                            { zIndex: 2, marginTop: -30 },
                          ]}
                          resizeMode="stretch"
                        />
                      </View>
                      <View style={styles.leftinfo}>
                        <Text style={styles.leftinfotext}>Sipariş No</Text>
                        <Text style={styles.leftinfotext}>İşlem Tarihi</Text>

                        <Text style={styles.leftinfotext}>İade Tutarı</Text>
                      </View>
                      <View style={styles.rightinfo}>
                        <Text style={styles.leftinfotext}>
                          : {data.order_id}
                        </Text>
                        <Text style={styles.leftinfotext}>
                          : {data.createdat}
                        </Text>

                        <Text style={styles.leftinfotext}>
                          : {data.total} TL
                        </Text>
                      </View>
                    </View>
                    <View style={styles.righticoncontainer}>
                      <TouchableOpacity
                        onPress={() => {
                          setModalDetay(true);
                          getDteay(data.order_id);
                        }}
                      >
                        <Image
                          source={require("../../assets/icons/rightarrow.png")}
                          resizeMode="stretch"
                          style={{
                            width: 40,
                            height: 40,
                          }}
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() =>
                          alttagid === ""
                            ? setAlttagid(data.order_id)
                            : alttagid !== data.order_id
                            ? setAlttagid(data.order_id)
                            : setAlttagid("")
                        }
                      >
                        <Image
                          source={require("../../assets/icons/updown.png")}
                          resizeMode="stretch"
                          style={{
                            width: 20,
                            height: 20,
                            tintColor: "#4D4D4D",
                          }}
                        />
                      </TouchableOpacity>
                    </View>
                  </Pressable>
                  {alttagid === data.order_id && (
                    <View style={styles.alttagcontainer}>
                      <View style={styles.alttagheader}>
                        <Text style={styles.alttagheadertext}>Satıcı</Text>
                        <Text style={styles.alttagheadertext}>
                          Ödeme Durumu
                        </Text>
                        <Text style={styles.alttagheadertext}>Durumu</Text>
                      </View>
                      <View style={styles.alttagheaderbody}>
                        <View>
                          {data?.seller_name.map((name, index) => (
                            <Text
                              key={index}
                              style={styles.alttagheaderbodytext}
                            >
                              {name}
                            </Text>
                          ))}
                        </View>
                        <View>
                          <Text style={styles.alttagheaderbodytext}>
                            {data.payback_status_name}
                          </Text>
                        </View>
                        <View>
                          {data?.status.map((name, index) => (
                            <Text
                              key={index}
                              style={styles.alttagheaderbodytext}
                            >
                              {name}
                            </Text>
                          ))}
                        </View>
                      </View>
                    </View>
                  )}
                </View>
              ))
            ) : (
              returnData.map((data, index) => (
                <View key={index} style={styles.card}>
                  <Pressable
                    style={[styles.cardicerik, styles.flex]}
                    key={data.return_id}
                  >
                    <View style={styles.cardbodyinfo}>
                      <View
                        style={{
                          marginRight: 20,
                          shadowColor: "#000",
                          shadowOffset: {
                            width: 0,
                            height: 3,
                          },
                          shadowOpacity: 0.29,
                          shadowRadius: 4.65,

                          elevation: 7,
                        }}
                      >
                        {data?.images?.map((image, index) => (
                          <Image
                            key={index}
                            source={{ uri: image }}
                            style={[
                              styles.leftimage,
                              { zIndex: 2, marginTop: index === 0 ? 0 : -30 },
                            ]}
                            resizeMode="stretch"
                          />
                        ))}
                        <Image
                          source={require("../../assets/image/home/superfiyat4.jpeg")}
                          style={[
                            styles.leftimage,
                            { zIndex: 2, marginTop: -30 },
                          ]}
                          resizeMode="stretch"
                        />
                      </View>
                      <View style={styles.leftinfo}>
                        <Text style={styles.leftinfotext}>Sipariş No</Text>
                        <Text style={styles.leftinfotext}>İşlem Tarihi</Text>

                        <Text style={styles.leftinfotext}>İade Tutarı</Text>
                      </View>
                      <View style={styles.rightinfo}>
                        <Text style={styles.leftinfotext}>
                          : {data.order_id}
                        </Text>
                        <Text style={styles.leftinfotext}>
                          : {data.createdat}
                        </Text>

                        <Text style={styles.leftinfotext}>
                          : {data.total} TL
                        </Text>
                      </View>
                    </View>
                    <View style={styles.righticoncontainer}>
                      <TouchableOpacity
                        onPress={() => {
                          setModalDetay(true);
                          getDteay(data.order_id);
                        }}
                      >
                        <Image
                          source={require("../../assets/icons/rightarrow.png")}
                          resizeMode="stretch"
                          style={{
                            width: 40,
                            height: 40,
                          }}
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() =>
                          alttagid === ""
                            ? setAlttagid(data.order_id)
                            : alttagid !== data.order_id
                            ? setAlttagid(data.order_id)
                            : setAlttagid("")
                        }
                      >
                        <Image
                          source={require("../../assets/icons/updown.png")}
                          resizeMode="stretch"
                          style={{
                            width: 20,
                            height: 20,
                            tintColor: "#4D4D4D",
                          }}
                        />
                      </TouchableOpacity>
                    </View>
                  </Pressable>
                  {alttagid === data.order_id && (
                    <View style={styles.alttagcontainer}>
                      <View style={styles.alttagheader}>
                        <Text style={styles.alttagheadertext}>Satıcı</Text>
                        <Text style={styles.alttagheadertext}>
                          Ödeme Durumu
                        </Text>
                        <Text style={styles.alttagheadertext}>Durumu</Text>
                      </View>
                      <View style={styles.alttagheaderbody}>
                        <View>
                          {data?.seller_name.map((name, index) => (
                            <Text
                              key={index}
                              style={styles.alttagheaderbodytext}
                            >
                              {name}
                            </Text>
                          ))}
                        </View>
                        <View>
                          <Text style={styles.alttagheaderbodytext}>
                            {data.payback_status_name}
                          </Text>
                        </View>
                        <View>
                          {data?.status.map((name, index) => (
                            <Text
                              key={index}
                              style={styles.alttagheaderbodytext}
                            >
                              {name}
                            </Text>
                          ))}
                        </View>
                      </View>
                    </View>
                  )}
                </View>
              ))
            )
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
          )}
        </View>
      </ScrollView>

      {/* iade detay sayfası */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalDetay}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModalDetay(!modalDetay);
        }}
      >
        <SafeAreaView style={styles.centeredViewpuan}>
          <LinearGradient
            colors={["#fda13d", "#ff3d4e"]}
            style={styles.gradient}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <TouchableOpacity
              onPress={() => setModalDetay(false)}
              style={styles.iconcontainer}
            >
              <Image
                source={require("../../assets/icons/newleft.png")}
                style={styles.newlefticon}
              />
            </TouchableOpacity>
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
              İptal ve İadeler
            </Text>
            <Text></Text>
          </LinearGradient>
          <View style={styles.modalView}>
            <ScrollView style={{ flex: 1 }}>
              <View style={styles.modalheader}>
                <View style={styles.modalheaderleft}>
                  <Text style={styles.btntext}>
                    {detay[0]?.seller_info[0]?.company}
                  </Text>
                </View>
                <View style={styles.modalheaderRight}>
                  <Text
                    style={{
                      marginRight: 10,
                      fontSize: 14,
                      color: "#333333",
                      fontWeight: "600",
                    }}
                  ></Text>
                  <LinearGradient
                    colors={["#3AADFC", "#3A83FC"]}
                    style={styles.saticiyasorgradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <Pressable
                      onPress={() => {
                        {
                          setSaticiyasor(true);
                        }
                      }}
                    >
                      <Text
                        style={{
                          color: "#fff",
                          fontSize: 14,
                          fontWeight: "700",
                        }}
                      >
                        Satıcıya Sor?
                      </Text>
                    </Pressable>
                  </LinearGradient>
                </View>
              </View>
              <Text
                style={{
                  textAlign: "justify",
                  fontSize: 12,
                  color: "#333333",
                  fontWeight: "500",
                }}
              >
                {detay[0]?.order_description}
              </Text>
              {detay &&
                detay[0]?.products?.map((item, index) => (
                  <View key={index} style={styles.card}>
                    <View style={styles.cardheader}>
                      <Text style={styles.headertext} numberOfLines={2}>
                        {item.product_name}
                      </Text>
                    </View>
                    <View style={styles.cardbody}>
                      <Image
                        source={{ uri: item.product_image }}
                        resizeMode="stretch"
                        style={{
                          width: 100,
                          height: 100,
                          borderRadius: 10,
                          marginRight: 10,
                          marginLeft: 10,
                        }}
                      />
                      <View style={styles.cardbodyinfo}>
                        <View style={styles.leftinfo}>
                          <Text style={styles.leftinfotext}>Adet</Text>
                          <Text style={styles.leftinfotext}>Ürün Fiyatı</Text>
                          <Text style={styles.leftinfotext}>
                            Sipariş Tutarı
                          </Text>
                          <Text style={styles.leftinfotext}>İade Sebebi</Text>
                          <Text style={styles.leftinfotext}>
                            İade Red Sebebi
                          </Text>
                        </View>
                        <View style={styles.rightinfo}>
                          <Text style={styles.leftinfotext}>
                            : {item.quantity}
                          </Text>
                          <Text style={styles.leftinfotext}>
                            : {item.product_price}
                          </Text>
                          <Text style={styles.leftinfotext}>
                            : {item.total} TL
                          </Text>
                          <Text style={styles.durum}>:{item.reason}</Text>
                          <Text style={styles.leftinfotext}>
                            : {item.payback_status_name}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.cardfooter}>
                      <LinearGradient
                        colors={["#BC2DFF", "#992DFF"]}
                        style={styles.degerlendir}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                      >
                        <TouchableOpacity
                          onPress={() =>
                            setUrundegerlendir(true) || setModalitem(item)
                          }
                        >
                          <Text style={styles.sepettext}>Değerlendir</Text>
                        </TouchableOpacity>
                      </LinearGradient>
                      <LinearGradient
                        colors={["#fda13d", "#Ff4051"]}
                        style={styles.sepet}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                      >
                        <TouchableOpacity
                          onPress={() => addBasket(item.product_id)}
                        >
                          <Text style={styles.sepettext}>Sepete Ekle</Text>
                        </TouchableOpacity>
                      </LinearGradient>
                    </View>
                  </View>
                ))}
            </ScrollView>
          </View>
        </SafeAreaView>

        {/* satıcıya sor */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={saticiyasor}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setSaticiyasor(!saticiyasor);
          }}
        >
          <View style={styles.centeredView}>
            {detay && (
              <View style={styles.firstmodalView}>
                <View style={[styles.flex, { width: "80%" }]}>
                  {/* <Image
                    source={require("../../assets/image/home/superfiyat1.jpeg")}
                    resizeMode="stretch"
                    style={{
                      width: 85,
                      height: 85,
                      borderRadius: 10,
                      marginRight: 2,
                    }}
                  /> */}
                  <View style={{ marginLeft: 10 }}>
                    <Text style={styles.urunadı}>
                      {detay[0]?.seller_info[0]?.company}
                    </Text>
                    <View style={styles.starmodal}>
                      <Stars
                        default={detay[0]?.seller_info[0]?.rating}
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
                      <Text> {detay[0]?.seller_info[0]?.rating} </Text>
                    </View>
                  </View>
                </View>
                <View style={{ marginTop: 20 }}>
                  <Text style={[styles.urunadı, { alignSelf: "center" }]}>
                    Satıcıya Sor?
                  </Text>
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
                      placeholder="Sorunuzu bu alana yazabilirsiniz"
                    />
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
                    <Pressable onPress={() => setSaticiyasor(!saticiyasor)}>
                      <Text
                        style={{
                          color: "#fff",
                          fontSize: 18,
                          fontWeight: "700",
                        }}
                      >
                        Vazgeç
                      </Text>
                    </Pressable>
                  </LinearGradient>
                  <LinearGradient
                    colors={["#2fac66", "#009640"]}
                    style={styles.buttongradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <TouchableOpacity
                      onPress={() => {
                        setOnaylamodal(true);
                        postQa();
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#fff",
                          fontWeight: "600",
                        }}
                      >
                        Onayla
                      </Text>
                    </TouchableOpacity>
                  </LinearGradient>
                </View>
              </View>
            )}
          </View>
          <Modal
            animationType="slide"
            transparent={true}
            visible={onaylaModal}
            onRequestClose={() => {
              Alert.alert("Modal has been closed.");
              setOnaylamodal(!onaylaModal);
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
                <Text style={[styles.modalText, { marginTop: 20 }]}>
                  Sorunuz satıcıya iletildi. Sorunuz cevaplandığında size
                  bildirim göndereceğiz.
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
                        setOnaylamodal(!onaylaModal) || setSaticiyasor(false)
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
            <View style={styles.firstmodalView}>
              <View style={[styles.flex, { width: "80%" }]}>
                <Image
                  // source={require("../../assets/image/home/superfiyat1.jpeg")}
                  source={{ uri: modalItem && modalItem?.product_image }}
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
                  <Text
                    style={{
                      color: "#333333",
                      fontSize: 14,
                      fontWeight: "600",
                    }}
                  >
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
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#fff",
                        fontWeight: "600",
                      }}
                    >
                      Kapat
                    </Text>
                  </TouchableOpacity>
                </LinearGradient>
                <LinearGradient
                  colors={["#28E884", "#28A884"]}
                  style={styles.buttongradient}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                >
                  <TouchableOpacity onPress={() => sendReview()}>
                    {isLoading ? (
                      <ActivityIndicator size="small" color="#fff" />
                    ) : (
                      <Text
                        style={{
                          fontSize: 16,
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
      </Modal>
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
  flex: {
    flexDirection: "row",

    justifyContent: "space-between",
  },
  butongroup: {
    margin: 10,
    padding: 10,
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
  hizlifiltrecontainer: {
    width: "25%",
    padding: 5,
    borderRightColor: "#4D4D4D",
    borderRightWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  btntext: {
    fontWeight: "bold",
    color: "#333333",
  },
  hızlıfiltre: {
    marginRight: 12,
  },
  body: {
    flex: 1,
    padding: 10,
  },
  card: {
    width: "100%",
    minHeight: 110,
    backgroundColor: "#fff",
    borderRadius: 10,
    // padding: 10,
    marginBottom: 10,

    borderWidth: 1,
    borderColor: "#B3B3B3",
    marginTop: 10,
  },
  cardicerik: {
    padding: 10,
  },
  cardheader: {
    width: "90%",
    padding: 10,
  },
  headertext: {
    fontSize: 14,
    color: "#333333",
    fontWeight: "600",
  },
  cardbody: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-around",
    marginTop: 10,
  },
  cardbodyinfo: {
    height: "100%",
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    padding: 10,
    flex: 1,
  },
  leftinfo: {
    marginRight: 5,
  },
  leftinfotext: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 5,
  },
  durum: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#424242",
    marginBottom: 5,
  },
  cardfooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginTop: 20,
    marginBottom: 10,
  },
  sepet: {
    backgroundColor: "#ff6000",
    padding: 10,
    borderRadius: 10,
    marginRight: 5,
  },
  degerlendir: {
    backgroundColor: "#BC2DFF",
    padding: 10,
    borderRadius: 10,
    marginRight: 5,
  },
  sepettext: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#fff",
  },
  odemedurum: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    borderColor: "grey",
    marginRight: 5,
  },
  odemedurumtext: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#505050",
  },
  saticiyasor: {
    borderWidth: 1,
    padding: 7,
    borderRadius: 5,
    borderColor: "grey",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  saticiyasortext: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#505050",
  },
  centeredViewpuan: {
    flex: 1,
    backgroundColor: "#fff",
  },
  modalView: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 10,
    width: "100%",
    marginBottom: 20,
    flex: 1,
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

  modalheader: {
    margin: 10,
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
    fontWeight: "500",
    lineHeight: 20,
  },
  star: {
    flexDirection: "row",
    marginBottom: 5,
  },
  starIcon: {
    tintColor: "darkgrey",
    width: 15,
    height: 15,
    marginRight: 5,
  },
  urunadı: {
    color: "#424242",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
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
  leftimage: {
    width: 45,
    height: 45,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: "lightgrey",
  },
  righticoncontainer: {
    alignItems: "center",
    justifyContent: "space-between",
  },
  alttagcontainer: {
    // height: 100,
    width: "100%",
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#B3B3B3",
    padding: 10,
  },
  alttagheader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  alttagheadertext: {
    color: "#333333",
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  alttagheaderbody: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  alttagheaderbodytext: {
    color: "#333333",
    fontWeight: "500",
    fontSize: 12,
  },
  modalheader: {
    margin: 10,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#e6e6e6",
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
  modalheaderleft: {
    width: "30%",
    padding: 5,
    borderRightColor: "#4D4D4D",
    borderRightWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  saticiyasorgradient: {
    alignItems: "center",
    padding: 10,
    borderRadius: 10,
  },
  modalheaderRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  kargoicon: {
    width: 55,
    height: 35,
    marginRight: 10,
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
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
});

export default IadelerimScreen;
