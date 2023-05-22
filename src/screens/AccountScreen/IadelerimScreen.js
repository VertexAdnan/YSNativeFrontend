import React, { useEffect, useState } from "react";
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

const IadelerimScreen = ({ navigation }) => {
  const [modalDetay, setModalDetay] = useState(false);
  const [modalOdemedurum, setOdememodaldurum] = useState(false);
  const [iadecontrol, setIadecontrol] = useState(0);
  const [saticiyasor, setSaticiyasor] = useState(false);
  const [text, onChangeText] = useState("");
  const [value, setValue] = useState("");
  const [onaylaModal, setOnaylamodal] = useState(false);
  const [filtre, setFiltre] = useState(6);
  const [alttagid, setAlttagid] = useState("");

  // payback_status_id kısmı için
  // handle_status_id = () => {
  //   setIadecontrol(modalData?.payback_status_id);
  const [filteredData, setFilteredData] = useState([]); // Filtrelenmiş verileri tutacak
  const handleFilter = (statusId) => {
    // Seçilen statusId ye göre verileri filtreledim
    const filtered =
      statusId === 6
        ? returnData
        : returnData.filter((data) => data.payback_status_id === statusId);

    // Filtrelenmiş verileri filteredData state ine kaydettim
    setFilteredData(filtered);
  };

  // tek bir iade için state kontrolu
  const [modalData, setModalData] = useState(null); // Modal için veri state'i

  useEffect(() => {
    console.log(modalData);
  }, [modalData]);
  console.log(filteredData);

  // listeyi getirmek için
  const [returnData, setReturnData] = useState([]);
  const customer_id = 1;

  const getReturns = async () => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/order/returns?customer_id=${customer_id}`,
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
    getReturns();
  }, []);
  console.log(modalData);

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
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => setFiltre(6) || handleFilter(6)}
          >
            <Text
              style={{
                color: filtre === 6 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              Tümü
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => setFiltre(0) || handleFilter(0)}
          >
            <Text
              style={{
                color: filtre === 0 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              {/* İade Edildi */}
              Hazırlanıyor
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => setFiltre(1) || handleFilter(1)}
          >
            <Text
              style={{
                color: filtre === 1 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              {/* İade Onaylandı */}
              Kargoda
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => setFiltre(2) || handleFilter(2)}
          >
            <Text
              style={{
                color: filtre === 2 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              {/* İade Ret Edildi */}
              Teslim Edildi
            </Text>
          </TouchableOpacity>
          {/* <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => setFiltre(3) || handleFilter(3)}
          >
            <Text
              style={{
                color: filtre === 3 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              İade İtilaflı Ret Edildi
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => setFiltre(4) || handleFilter(4)}
          >
            <Text
              style={{
                color: filtre === 4 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              Ödeme Bekleniyor
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => setFiltre(5) || handleFilter(5)}
          >
            <Text
              style={{
                color: filtre === 5 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              Ödeme Gerçekleşti
            </Text>
          </TouchableOpacity> */}
        </ScrollView>
      </View>
      <ScrollView style={styles.body}>
        {filteredData.length > 0
          ? filteredData.map((data) => (
              <View style={styles.card}>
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
                      <Image
                        source={require("../../assets/image/home/superfiyat1.jpeg")}
                        style={[styles.leftimage, { zIndex: 1 }]}
                        resizeMode="stretch"
                      />
                      <Image
                        source={require("../../assets/image/home/superfiyat2.jpeg")}
                        style={[
                          styles.leftimage,
                          { zIndex: 2, marginTop: -30 },
                        ]}
                        resizeMode="stretch"
                      />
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
                      <Text style={styles.leftinfotext}>: {data.order_id}</Text>
                      <Text style={styles.leftinfotext}>
                        : {data.return_date}
                      </Text>

                      <Text style={styles.leftinfotext}>
                        : {data.return_total} TL
                      </Text>
                    </View>
                  </View>
                  <View style={styles.righticoncontainer}>
                    <TouchableOpacity
                      onPress={() => {
                        setModalDetay(true);
                        setModalData(data);
                        console.log(modalData);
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
                          ? setAlttagid(data.description)
                          : alttagid !== data.description
                          ? setAlttagid(data.description)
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
                {alttagid === data.description && (
                  <View style={styles.alttagcontainer}>
                    <View style={styles.alttagheader}>
                      <Text style={styles.alttagheadertext}>Satıcı</Text>
                      <Text style={styles.alttagheadertext}>Ödeme Durumu</Text>
                      <Text style={styles.alttagheadertext}>Durumu</Text>
                    </View>
                    <View style={styles.alttagheaderbody}>
                      <Text style={styles.alttagheaderbodytext}>
                        {data.seller_name}
                      </Text>
                      <Text style={styles.alttagheaderbodytext}>
                        {data.reason}
                      </Text>
                      <Text style={styles.alttagheaderbodytext}>
                        {data.status}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            ))
          : returnData.map((data) => (
              <View style={styles.card}>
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
                      <Image
                        source={require("../../assets/image/home/superfiyat1.jpeg")}
                        style={[styles.leftimage, { zIndex: 1 }]}
                        resizeMode="stretch"
                      />
                      <Image
                        source={require("../../assets/image/home/superfiyat2.jpeg")}
                        style={[
                          styles.leftimage,
                          { zIndex: 2, marginTop: -30 },
                        ]}
                        resizeMode="stretch"
                      />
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
                      <Text style={styles.leftinfotext}>: {data.order_id}</Text>
                      <Text style={styles.leftinfotext}>
                        : {data.return_date}
                      </Text>

                      <Text style={styles.leftinfotext}>
                        : {data.return_total} TL
                      </Text>
                    </View>
                  </View>
                  <View style={styles.righticoncontainer}>
                    <TouchableOpacity
                      onPress={() => {
                        setModalDetay(true);
                        setModalData(data);
                        console.log(modalData);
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
                          ? setAlttagid(data.description)
                          : alttagid !== data.description
                          ? setAlttagid(data.description)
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
                {alttagid === data.description && (
                  <View style={styles.alttagcontainer}>
                    <View style={styles.alttagheader}>
                      <Text style={styles.alttagheadertext}>Satıcı</Text>
                      <Text style={styles.alttagheadertext}>Ödeme Durumu</Text>
                      <Text style={styles.alttagheadertext}>Durumu</Text>
                    </View>
                    <View style={styles.alttagheaderbody}>
                      <Text style={styles.alttagheaderbodytext}>
                        {data.seller_name}
                      </Text>
                      <Text style={styles.alttagheaderbodytext}>
                        {data.reason}
                      </Text>
                      <Text style={styles.alttagheaderbodytext}>
                        {data.status}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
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
            <ScrollView>
              <View style={styles.modalheader}>
                <View style={styles.modalheaderleft}>
                  <Text style={styles.btntext}>Satıcı</Text>
                </View>
                <View style={styles.modalheaderRight}>
                  <Image
                    style={styles.kargoicon}
                    resizeMode="stretch"
                    source={require("../../assets/icons/hepsijet-kargo.png")}
                  />
                  <LinearGradient
                    colors={["#3AADFC", "#3A83FC"]}
                    style={styles.saticiyasorgradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <Pressable
                      onPress={() => {
                        setSaticiyasor(true);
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
              <Text>
                İade işleminiz satıcı tarafından onaylandığında 277,01 TL
                tutarındaki geri ödemeniz ****5025 numaralı banka kartınıza iade
                edilecektir.
              </Text>
              <View style={styles.card}>
                <View style={styles.cardheader}>
                  <Text style={styles.headertext} numberOfLines={2}>
                    {modalData?.product_name}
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
                      <Text style={styles.leftinfotext}>Adet</Text>
                      <Text style={styles.leftinfotext}>Ürün Fiyatı</Text>
                      <Text style={styles.leftinfotext}>Sipariş Tutarı</Text>
                      <Text style={styles.leftinfotext}>İade Sebebi</Text>
                      <Text style={styles.leftinfotext}>İade Red Sebebi</Text>
                    </View>
                    <View style={styles.rightinfo}>
                      <Text style={styles.leftinfotext}>
                        : {modalData?.quantity}
                      </Text>
                      <Text style={styles.leftinfotext}>
                        : {modalData?.product_price}
                      </Text>
                      <Text style={styles.leftinfotext}>
                        : {modalData?.return_total} TL
                      </Text>
                      <Text style={styles.durum}>
                        : İade {modalData?.description}
                      </Text>
                      <Text style={styles.leftinfotext}>
                        : {modalData?.reason}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.cardfooter}>
                  <TouchableOpacity style={styles.degerlendir}>
                    <Text style={styles.sepettext}>Değerlendir</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.sepet}>
                    <Text style={styles.sepettext}>Sepete Ekle</Text>
                  </TouchableOpacity>
                </View>
              </View>
              {/* <View style={styles.modalheader}>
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
              </View> */}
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
    alignItems: "flex-start",
    justifyContent: "space-between",
    padding: 10,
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
});

export default IadelerimScreen;
