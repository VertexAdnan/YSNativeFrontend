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
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { AuthContext } from "../../context/AuthContext";

const IadelerimScreen = () => {
  const { userInfo } = useContext(AuthContext);
  const [modalDetay, setModalDetay] = useState(false);
  const [modalOdemedurum, setOdememodaldurum] = useState(false);
  const [iadecontrol, setIadecontrol] = useState(0);
  const [saticiyasor, setSaticiyasor] = useState(false);
  const [text, onChangeText] = useState("");
  const [value, setValue] = useState("");
  const [onaylaModal, setOnaylamodal] = useState(false);

  // payback_status_id kısmı için
  // handle_status_id = () => {
  //   setIadecontrol(modalData?.payback_status_id);
  const [filteredData, setFilteredData] = useState([]); // Filtrelenmiş verileri tutacak
  const handleFilter = (statusId) => {
    // Seçilen statusId ye göre verileri filtreledim
    const filtered =
      statusId === 6
        ? returnData
        : returnData.filter((data) => data?.payback_status_id === statusId);

    // Filtrelenmiş verileri filteredData state ine kaydettim
    setFilteredData(filtered);
  };

  // tek bir iade için state kontrolu
  const [modalData, setModalData] = useState(null); // Modal için veri state'i
  useEffect(() => {
    console.log(modalData);
  }, [modalData]);
  console.log(modalData);

  // listeyi getirmek için
  const [returnData, setReturnData] = useState([]);
  const id = userInfo?.customer_id ;

  const getReturns = async (id) => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/order/returns?customer_id=${id}`,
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

  useEffect(() => {
    getReturns(id);
  }, [id]);
  console.log("************")
  console.log(returnData);

  // soru sor alanı açin post işlemi
  const [qa, setQa] = useState([]);
  function postQa() {
    const request = {
      customer_id: { customer_id },
      seller_id: modalData?.seller_id,
      message: text,
      product_id: modalData?.product_id, //OPTIONAL
    };
    //  API URL:qa/addquestion
    fetch("http://193.31.116.20/qa/addquestion", {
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
        console.log(qa);
        console.log(text);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#ff3d4e"]}
        style={styles.gradient}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
          İade Detaylarım
        </Text>
      </LinearGradient>
      <View style={styles.butongroup}>
        <Text style={styles.btntext}>Hızlı Filitre</Text>
        <ScrollView
          pagingEnabled={false}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(2)}
          >
            <Text>İade Edildi</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(3)}
          >
            <Text>İade Onaylandı</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(5)}
          >
            <Text>İade Ret Edildi</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(6)}
          >
            <Text>İade İtilaflı Ret Edildi </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(4)}
          >
            <Text>Ödeme Bekleniyor</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(5)}
          >
            <Text>Ödeme Gerçekleşti</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(0)}
          >
            <Text>Tümü</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <ScrollView style={styles.body}>
        {/* <Pressable
          style={[styles.card, styles.flex]}
          onPress={() => setModalDetay(true)}>
          <View style={styles.cardbodyinfo}>
            <View style={styles.leftinfo}>
              <Text style={styles.leftinfotext}>Sipariş No</Text>
              <Text style={styles.leftinfotext}>İade Tarihi</Text>
              <Text style={styles.leftinfotext}>İade Durumu</Text>
              <Text style={styles.leftinfotext}>İade Tutarı </Text>
            </View>
            <View style={styles.rightinfo}>
              <Text style={styles.leftinfotext}>: 2202321254</Text>
              <Text style={styles.leftinfotext}>: 25.01.2023 - 23:59</Text>
              <Text style={styles.durum}>: İade Onay Bekliyor</Text>
              <Text style={styles.leftinfotext}>: 704,99₺</Text>
            </View>
          </View>
          <Image
            source={require('../../assets/icons/rightarrow.png')}
            resizeMode="stretch"
            style={{
              width: 40,
              height: 40,
            }}
          />
        </Pressable> */}
        {filteredData.length > 0
          ? filteredData.map((data) => (
              <Pressable
                style={[styles.card, styles.flex]}
                onPress={() => {
                  setModalDetay(true);
                  setModalData(data);
                  console.log(modalData);
                }}
                key={data.return_id}
              >
                <View style={styles.cardbodyinfo}>
                  <View style={styles.leftinfo}>
                    <Text style={styles.leftinfotext}>Sipariş No</Text>
                    <Text style={styles.leftinfotext}>İade Tarihi</Text>
                    <Text style={styles.leftinfotext}>İade Durumu</Text>
                    <Text style={styles.leftinfotext}>İade Tutarı</Text>
                  </View>
                  <View style={styles.rightinfo}>
                    <Text style={styles.leftinfotext}>
                      : {data.order_product_id}
                    </Text>
                    <Text style={styles.leftinfotext}>: {data?.return_id}</Text>
                    <Text style={styles.durum}>: {data?.status}</Text>
                    <Text style={styles.leftinfotext}>
                      : {data?.product_price} ₺
                    </Text>
                  </View>
                </View>
                <Image
                  source={require("../../assets/icons/rightarrow.png")}
                  resizeMode="stretch"
                  style={{
                    width: 40,
                    height: 40,
                  }}
                />
              </Pressable>
            ))
          : returnData.map((data) => (
              <Pressable
                style={[styles.card, styles.flex]}
                onPress={() => {
                  setModalDetay(true);
                  setModalData(data);
                  console.log(modalData);
                }}
                key={data?.return_id}
              >
                <View style={styles.cardbodyinfo}>
                  <View style={styles.leftinfo}>
                    <Text style={styles.leftinfotext}>Sipariş No</Text>
                    <Text style={styles.leftinfotext}>İade Tarihi</Text>
                    <Text style={styles.leftinfotext}>İade Durumu</Text>
                    <Text style={styles.leftinfotext}>İade Tutarı</Text>
                  </View>
                  <View style={styles.rightinfo}>
                    <Text style={styles.leftinfotext}>
                      : {data?.order_product_id}
                    </Text>
                    <Text style={styles.leftinfotext}>: {data?.return_id}</Text>
                    <Text style={styles.durum}>: {data?.status}</Text>
                    <Text style={styles.leftinfotext}>
                      : {data?.product_price} ₺
                    </Text>
                  </View>
                </View>
                <Image
                  source={require("../../assets/icons/rightarrow.png")}
                  resizeMode="stretch"
                  style={{
                    width: 40,
                    height: 40,
                  }}
                />
              </Pressable>
            ))}
      </ScrollView>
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
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
              İade Detaylarım
            </Text>
          </LinearGradient>
          <View style={styles.modalView}>
            <ScrollView>
              <View style={styles.modalheader}>
                <Text style={styles.durum}>
                  Sipariş No : {modalData?.order_product_id}
                </Text>
                <Text style={styles.durum}>
                  Sipariş Tarihi : {modalData?.order_date}
                </Text>
              </View>
              <View style={styles.card}>
                <View style={styles.cardheader}>
                  <Text style={styles.headertext} numberOfLines={2}>
                    ürün
                  </Text>
                </View>
                <View style={styles.cardbody}>
                  <Image
                    source={{ uri: modalData?.image }}
                    resizeMode="stretch"
                    style={{
                      width: 65,
                      height: 65,
                      borderRadius: 10,
                      marginRight: 2,
                    }}
                  />
                  <View style={styles.cardbodyinfo}>
                    <View style={styles.leftinfo}>
                      <Text style={styles.leftinfotext}>İade Tarihi</Text>
                      <Text style={styles.leftinfotext}>İade Miktarı</Text>
                      <Text style={styles.leftinfotext}>İade Tutarı </Text>
                      <Text style={styles.leftinfotext}>İade Durumu</Text>
                      <Text style={styles.leftinfotext}>İade Sebebi</Text>
                      <Text style={styles.leftinfotext}>Satıcı</Text>
                    </View>
                    <View style={styles.rightinfo}>
                      <Text style={styles.leftinfotext}>
                        : {modalData?.return_date}
                      </Text>
                      <Text style={styles.leftinfotext}>
                        : {modalData?.quantity}
                      </Text>
                      <Text style={styles.leftinfotext}>
                        : {modalData?.product_price} TL
                      </Text>
                      <Text style={styles.durum}>
                        : İade {modalData?.status}
                      </Text>
                      <Text style={styles.leftinfotext}>
                        : {modalData?.reason}
                      </Text>
                      <Text style={styles.leftinfotext}>
                        : {modalData?.seller_name}
                      </Text>
                    </View>
                  </View>
                  {/* <Image
                    source={require("../../assets/icons/account/hepsijet.png")}
                    resizeMode="stretch"
                    style={{
                      width: 55,
                      height: 20,
                      marginLeft: -30,
                    }}
                  /> */}
                </View>
                <View style={styles.cardfooter}>
                  <TouchableOpacity style={styles.sepet}>
                    <Text style={styles.sepettext}>Sepete Ekle</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setOdememodaldurum(true);
                      setIadecontrol(modalData?.payback_status_id);
                    }}
                    style={styles.odemedurum}
                  >
                    <Text style={styles.odemedurumtext}>Ödeme Durumu</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setSaticiyasor(true);
                    }}
                    style={styles.saticiyasor}
                  >
                    <Image
                      source={require("../../assets/icons/account/soru.png")}
                      resizeMode="stretch"
                      style={{
                        width: 20,
                        height: 20,
                        marginRight: 5,
                      }}
                    />
                    <Text style={styles.saticiyasortext}>Satıcıya Sor?</Text>
                  </TouchableOpacity>
                </View>
              </View>
              {/* <View style={styles.card}>
                <View style={styles.cardheader}>
                  <Text style={styles.headertext} numberOfLines={2}>
                    Kablosuz Yaka Mikrofonu 3.5mm çok yönlü kondenser yaka
                    mikrofon
                  </Text>
                </View>
                <View style={styles.cardbody}>
                  <Image
                    source={require('../../assets/image/home/superfiyat1.jpeg')}
                    resizeMode="stretch"
                    style={{
                      width: 65,
                      height: 65,
                      borderRadius: 10,
                      marginRight: 2,
                    }}
                  />
                  <View style={styles.cardbodyinfo}>
                    <View style={styles.leftinfo}>
                      <Text style={styles.leftinfotext}>İade Tarihi</Text>
                      <Text style={styles.leftinfotext}>İade Miktarı</Text>
                      <Text style={styles.leftinfotext}>İade Tutarı </Text>
                      <Text style={styles.leftinfotext}>İade Durumu</Text>
                      <Text style={styles.leftinfotext}>İade Sebebi</Text>
                      <Text style={styles.leftinfotext}>Satıcı</Text>
                    </View>
                    <View style={styles.rightinfo}>
                      <Text style={styles.leftinfotext}>: 24.02.2023</Text>
                      <Text style={styles.leftinfotext}>: 10</Text>
                      <Text style={styles.leftinfotext}>: 475,00</Text>
                      <Text style={styles.durum}>: İade Onay Bekliyor</Text>
                      <Text style={styles.leftinfotext}>
                        : Eksik Hatalı Ürün
                      </Text>
                      <Text style={styles.leftinfotext}>: Alan Şanslı</Text>
                    </View>
                  </View>
                  <Image
                    source={require('../../assets/icons/account/hepsijet.png')}
                    resizeMode="stretch"
                    style={{
                      width: 55,
                      height: 20,
                      marginLeft: -30,
                    }}
                  />
                </View>
                <View style={styles.cardfooter}>
                  <TouchableOpacity style={styles.sepet}>
                    <Text style={styles.sepettext}>Sepete Ekle</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setOdememodaldurum(true)}
                    style={styles.odemedurum}>
                    <Text style={styles.odemedurumtext}>Ödeme Durumu</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setSaticiyasor(true)}
                    style={styles.saticiyasor}>
                    <Image
                      source={require('../../assets/icons/account/soru.png')}
                      resizeMode="stretch"
                      style={{
                        width: 20,
                        height: 20,
                        marginRight: 5,
                      }}
                    />
                    <Text style={styles.saticiyasortext}>Satıcıya Sor?</Text>
                  </TouchableOpacity>
                </View>
              </View> */}
            </ScrollView>
            <LinearGradient
              colors={["#fda13d", "#ff3d4e"]}
              style={styles.buttongradient}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
            >
              <Pressable onPress={() => setModalDetay(!modalDetay)}>
                <Text
                  style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}
                >
                  Kapat
                </Text>
              </Pressable>
            </LinearGradient>
          </View>
        </SafeAreaView>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalOdemedurum}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setOdememodaldurum(!modalOdemedurum);
          }}
        >
          <View style={styles.centeredView}>
            {iadecontrol == 0 && (
              <View style={styles.firstmodalView}>
                <Text
                  style={{ fontSize: 18, color: "#ff6000", fontWeight: "bold" }}
                >
                  İade Onay Bekliyor
                </Text>
                <Text style={[styles.modalText, { marginTop: 20 }]}>
                  İade işleminiz satıcı tarafından onaylandığında{" "}
                  {modalData?.product_price} TL tutarındaki geri ödemeniz
                  ****5025 numaralı banka kartınıza iade edilecektir.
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
                      onPress={() => setOdememodaldurum(!modalOdemedurum)}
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
            )}
            {iadecontrol == 1 && (
              <View style={styles.firstmodalView}>
                <Text
                  style={{ fontSize: 18, color: "#009640", fontWeight: "bold" }}
                >
                  İade Onaylandı
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    color: "grey",
                    fontWeight: "bold",
                    marginTop: 5,
                  }}
                >
                  iade Onay Tarihi : {modalData?.return_date}
                </Text>
                <Text style={[styles.modalText, { marginTop: 20 }]}>
                  İade işleminiz satıcı tarafından onaylandığında{" "}
                  {modalData?.product_price} TL tutarındaki geri ödemeniz
                  ****5025 numaralı banka kartınıza iade edilecektir.
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    color: "red",
                    marginTop: 5,
                    marginBottom: 10,
                  }}
                >
                  Bankanızın bu tutarı kartınıza yansıtma süresi en geç 2 iş
                  günüdür. Bu süre bankanız tarafından belirlenir. Belirtilen
                  süre geçmesine rağmen geri ödemeniz yapılmadıysa bankanızla
                  iletişime geçebilirsiniz.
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
                      onPress={() => setOdememodaldurum(!modalOdemedurum)}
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
            )}
            {iadecontrol == 2 && (
              <View style={styles.firstmodalView}>
                <Text
                  style={{ fontSize: 18, color: "red", fontWeight: "bold" }}
                >
                  İade Ret Edildi
                </Text>

                <Text style={[styles.modalText, { marginTop: 20 }]}>
                  İade ettiğiniz ürün, Kullanılmış Ürün gerekçesi ile satıcı
                  tarafından ret edilmiştir.Ürün en kısa sürede tarafınıza
                  tekrar kargolanacaktır.
                </Text>
                <View
                  style={{
                    backgroundColor: "#f5f5f5",
                    padding: 10,
                    borderRadius: 5,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      color: "#424242",
                      marginTop: 5,
                      marginBottom: 10,
                    }}
                  >
                    Soru ve şikayetleriniz için 0850 2595995 numaralı müşteri
                    hizmetleri numaramızdan müşteri temsilcilerimiz ile
                    görüşebilirsiniz.
                  </Text>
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
                    <Pressable
                      onPress={() => setOdememodaldurum(!modalOdemedurum)}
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
            )}
          </View>
        </Modal>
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
                  <Text style={styles.urunadı}>{modalData?.product_name}</Text>
                  <View style={styles.star}>
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[
                        styles.starIcon,
                        {
                          tintColor: modalData?.rate >= 1 ? "#ffd700" : "grey",
                        },
                      ]}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[
                        styles.starIcon,
                        {
                          tintColor: modalData?.rate >= 2 ? "#ffd700" : "grey",
                        },
                      ]}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[
                        styles.starIcon,
                        {
                          tintColor: modalData?.rate >= 3 ? "#ffd700" : "grey",
                        },
                      ]}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[
                        styles.starIcon,
                        {
                          tintColor: modalData?.rate >= 4 ? "#ffd700" : "grey",
                        },
                      ]}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[
                        styles.starIcon,
                        {
                          tintColor: modalData?.rate >= 5 ? "#ffd700" : "grey",
                        },
                      ]}
                    />
                    <Text>{modalData?.rate}</Text>
                  </View>
                  <Text style={styles.urunadı}>
                    {modalData?.product_price} TL
                  </Text>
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
    justifyContent: "center",
    padding: 15,
  },
  flex: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  butongroup: {
    margin: 10,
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
  body: {
    flex: 1,
    padding: 10,
  },
  card: {
    width: "100%",
    // height: 270,
    borderWidth: 1,
    borderColor: "grey",
    backgroundColor: "#fff",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  cardheader: {
    width: "90%",
  },
  headertext: {
    fontSize: 16,
    color: "#252525",
    fontWeight: "bold",
  },
  cardbody: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginTop: 10,
  },
  cardbodyinfo: {
    height: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftinfo: {
    marginRight: 5,
  },
  leftinfotext: {
    fontSize: 16,
    fontWeight: "600",
    color: "#424242",
    marginBottom: 5,
  },
  durum: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#424242",
    marginBottom: 5,
  },
  cardfooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
  },
  sepet: {
    backgroundColor: "#ff6000",
    padding: 10,
    borderRadius: 5,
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
});

export default IadelerimScreen;
