import React, { useEffect, useState, useContext} from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Pressable,
  Modal,
  Alert,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import CheckBox from "@react-native-community/checkbox";
import { Dropdown } from "react-native-element-dropdown";
import { AuthContext } from "../../context/AuthContext";

const dataiadesebebi = [
  { label: "İade sebebi", value: "1" },
  { label: "Second sebep", value: "2" },
];
const kargoyunereye = [
  { label: "Ürün Korgo Şubesine Teslim Edeceğim", value: "1" },
  { label: "Ürün Mağazaya Teslim Edeceğim", value: "2" },
];

const iademiktarı = [
  { label: "İade Miktarı Seçin", value: "1" },
  { label: " ikinci İade Miktarı Seçin", value: "2" },
];

const SiparislerimScreen = () => {
  const { userInfo } = useContext(AuthContext);
  const [modalDetay, setModalDetay] = useState(false);
  const [value, setValue] = useState("");
  const [text, onChangeText] = useState("");
  const [modalFaturabilgi, setFaturabilgi] = useState(false);
  const [saticiyasor, setSaticiyasor] = useState(false);
  const [onaylaModal, setOnaylamodal] = useState(false);
  const [degerlendirmodal, setUrundegerlendir] = useState(false);
  const [degerlnedironaylaModal, seDegerlendirmeOnaylamodal] = useState(false);
  const [isSelected, setSelection] = useState(false);
  const [iadeetmodal, setiadeetmodal] = useState(false);
  const [iadeonayla, setiadeonayla] = useState(false);
  const [iademiktarıı, setIademiktarı] = useState(null);
  const [iadesebebi, setIadesebebi] = useState(null);
  const [kargonereye, setKargonereye] = useState(null);
  const [iadeolustu, setIaedeolustu] = useState(false);
  const [iptaletmpodal, setIptaletmodal] = useState(false);
  const [iptalonay, setIptalonay] = useState(false);

  // detay sayfalarındaki eksik bilgileri bi önceki sayfadan almakiçin
  const [orderdetay, setorderDetay] = useState(null);

  // hızlı filtreleme yapmak için
  const [postStatus, setPostStatus] = useState(null);
  const handlePostStatus = async (value) => {
    await setPostStatus(value);
    getOrderList();
  };
  const [filteredData, setFilteredData] = useState([]); // Filtrelenmiş verileri tutacak
  const handleFilter = (status) => {
  
    
    // Seçilen status ye göre verileri filtreledim
    const filtered =
      status === 5
        ? orderList
        : orderList.filter((order) => order.status === status);

    // Filtrelenmiş verileri filteredData state ine kaydettim
    setFilteredData(filtered);
    console.log(filtered)
  };

  // yıldız ikonları ile oy vermek için
  const [rating, setRating] = useState(0);
  //apiden gelen rateleri almak için
  const [rated, setRated] = useState(0);

  const handleRating = (value) => {
    setRating(value);
  };
  // apiden post isteği yapıyorum
  const [orderList, setOrderList] = useState([]);

  function getOrderList() {
    const customer_id = 3356;
    const postData = {
      customer_id: customer_id,
      //  seller_name: "sefa",

      // date_start: "2023-02-10",
      // date_end: "2023-02-20",
    };
    if (postStatus !== null) {
      postData.status = postStatus;
    }

    fetch("http://193.31.116.20/order/getOrderList", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(postData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        console.log();
        setOrderList(data);
        console.log(postStatus);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  useEffect(() => {
    getOrderList();
  }, []);

  console.log(orderList);

  //  orderid ye göre get işlemi
  const [orderContent, setOrderContent] = useState([]);
  const [orderProduct, setOrderProduct] = useState([]);
  function getOrderById(order_id) {
    fetch(`http://193.31.116.20/order/${order_id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        console.log();
        setOrderContent([data]);
      })
      .catch((error) => {
        console.error(error);
      });
  }
  // siparişteki ürünleri değişkene atıyorum
  useEffect(() => {
    if (orderContent.length > 0) {
      setOrderProduct(orderContent[0].orderProducts);
    }
  }, [orderContent]);
  console.log(
    "-----------------------------------------------------------------------------------------"
  );
  // console.log(orderProduct);
  console.log(orderContent);
  console.log(
    "-----------------------------------------------------------------------------------------"
  );
  console.log(orderProduct);
  console.log(
    "-----------------------------------------------------------------------------------------"
  );

  // değerlendirme alanı için post işlemi
  const [review, setReview] = useState([]);
  function postReview() {
    const request = {
      customer_id: 3356,
      product_id: 1,
      review: text,
      rate: rating,
      perm: isSelected ? 1 : 0,
    };

    fetch("http://193.31.116.20/review/addtoproduct", {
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
        setReview(data);
        console.log(review);
        console.log(text);
        console.log(rating);
      })
      .catch((error) => {
        console.error(error);
      });
  }
  //  sorucevap alanı için post işlemi
  const [qa, setQa] = useState([]);
  function postQa() {
    const request = {
      customer_id: "3356",
      seller_id: 2,
      message: text,
      product_id: 114877, //OPTIONAL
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
          Siparişlerim
        </Text>
      </LinearGradient>
      <View style={styles.butongroup}>
        <Text style={styles.btntext}>Hızlı Filitre</Text>
        <ScrollView
          pagingEnabled={false}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <TouchableOpacity style={styles.hızlıfiltre} onPress={() => handleFilter(0)}>
            <Text>Siparişiniz Alındı</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(1)}
          >
            <Text>Hazırlanıyor</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(2)}
          >
            <Text>İptal Edildi</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(3)}
          >
            <Text>Teslim Edildi </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(4)}
          >
            <Text>Tamamlananlar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(5)}
          >
            <Text>Tümü</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <ScrollView style={styles.body}>
        <View>
          {/* **************** */}
          {filteredData.length > 0
            ? filteredData.map((order) => (
                <View key={order.order_id} style={styles.cardContainer}>
                  <Pressable
                    onPress={() => {
                      setModalDetay(true);
                      getOrderById(order.order_id);
                      setorderDetay(order);
                    }}
                    style={styles.card}
                  >
                    <Image
                      // source={require("../../assets/image/home/superfiyat1.jpeg")}
                      source={{ uri: order.image }}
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
                        <Text style={styles.leftinfotext}>Sipariş Tarihi </Text>
                        <Text style={styles.leftinfotext}>Sipariş Durumu</Text>
                        <Text style={styles.leftinfotext}>Sipariş Tutarı</Text>
                      </View>
                      <View style={styles.rightinfo}>
                        <Text style={styles.leftinfotext}>
                          : {order.createdat}
                        </Text>
                        <Text style={styles.durum}>: {order.status}</Text>
                        <Text style={styles.leftinfotext}>
                          : {order.total}₺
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
                  <View style={styles.cardfooter}>
                    <TouchableOpacity
                      onPress={() => {
                        setFaturabilgi(true);
                        getOrderById(order.order_id);
                        setorderDetay(order);
                        console.log(orderContent);
                      }}
                      style={styles.cardbutton}
                    >
                      <Image
                        source={require("../../assets/icons/text.png")}
                        resizeMode="stretch"
                        style={{
                          width: 20,
                          height: 20,
                          marginRight: 5,
                        }}
                      />
                      <Text style={styles.text}>Fatura Bilgileri</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.cardbutton}>
                      <Image
                        source={require("../../assets/icons/pdf.png")}
                        resizeMode="stretch"
                        style={{
                          width: 20,
                          height: 20,
                        }}
                      />
                      <Text style={styles.text}>Sip. Sözleşmesi</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            : orderList.map((order) => (
                <View key={order.order_id} style={styles.cardContainer}>
                  <Pressable
                    onPress={() => {
                      setModalDetay(true);
                      getOrderById(order.order_id);
                      setorderDetay(order);
                    }}
                    style={styles.card}
                  >
                    <Image
                      // source={require("../../assets/image/home/superfiyat1.jpeg")}
                      source={{ uri: order.image }}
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
                        <Text style={styles.leftinfotext}>Sipariş Tarihi </Text>
                        <Text style={styles.leftinfotext}>Sipariş Durumu</Text>
                        <Text style={styles.leftinfotext}>Sipariş Tutarı</Text>
                      </View>
                      <View style={styles.rightinfo}>
                        <Text style={styles.leftinfotext}>
                          : {order.createdat}
                        </Text>
                        <Text style={styles.durum}>: {order.status}</Text>
                        <Text style={styles.leftinfotext}>
                          : {order.total}₺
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
                  <View style={styles.cardfooter}>
                    <TouchableOpacity
                      onPress={() => {
                        setFaturabilgi(true);
                        getOrderById(order.order_id);
                        setorderDetay(order);
                        console.log(orderContent);
                      }}
                      style={styles.cardbutton}
                    >
                      <Image
                        source={require("../../assets/icons/text.png")}
                        resizeMode="stretch"
                        style={{
                          width: 20,
                          height: 20,
                          marginRight: 5,
                        }}
                      />
                      <Text style={styles.text}>Fatura Bilgileri</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.cardbutton}>
                      <Image
                        source={require("../../assets/icons/pdf.png")}
                        resizeMode="stretch"
                        style={{
                          width: 20,
                          height: 20,
                        }}
                      />
                      <Text style={styles.text}>Sip. Sözleşmesi</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}

          {/* ************************* */}
          {/* {filteredData.map((order) => (
            <View key={order.order_id} style={styles.cardContainer}>
              <Pressable
                onPress={() => {
                  setModalDetay(true);
                  getOrderById(order.order_id);
                  setorderDetay(order);
                }}
                style={styles.card}
              >
                <Image
                  // source={require("../../assets/image/home/superfiyat1.jpeg")}
                  source={{ uri: order.image }}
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
                    <Text style={styles.leftinfotext}>Sipariş Tarihi </Text>
                    <Text style={styles.leftinfotext}>Sipariş Durumu</Text>
                    <Text style={styles.leftinfotext}>Sipariş Tutarı</Text>
                  </View>
                  <View style={styles.rightinfo}>
                    <Text style={styles.leftinfotext}>: {order.createdat}</Text>
                    <Text style={styles.durum}>: {order.status}</Text>
                    <Text style={styles.leftinfotext}>: {order.total}₺</Text>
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
              <View style={styles.cardfooter}>
                <TouchableOpacity
                  onPress={() => {
                    setFaturabilgi(true);
                    getOrderById(order.order_id);
                    setorderDetay(order);
                    console.log(orderContent);
                  }}
                  style={styles.cardbutton}
                >
                  <Image
                    source={require("../../assets/icons/text.png")}
                    resizeMode="stretch"
                    style={{
                      width: 20,
                      height: 20,
                      marginRight: 5,
                    }}
                  />
                  <Text style={styles.text}>Fatura Bilgileri</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cardbutton}>
                  <Image
                    source={require("../../assets/icons/pdf.png")}
                    resizeMode="stretch"
                    style={{
                      width: 20,
                      height: 20,
                    }}
                  />
                  <Text style={styles.text}>Sip. Sözleşmesi</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))} */}
        </View>

        {/* 

        <View style={styles.cardContainer}>
          <Pressable onPress={() => setModalDetay(true)} style={styles.card}>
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
                <Text style={styles.leftinfotext}>Sipariş Tarihi </Text>
                <Text style={styles.leftinfotext}>Sipariş Drumu</Text>
                <Text style={styles.leftinfotext}>Sipariş Tutarı</Text>
              </View>
              <View style={styles.rightinfo}>
                <Text style={styles.leftinfotext}>: 25.01.2023 - 23:59</Text>
                <Text style={styles.durum}>: Siparişiniz Alındı</Text>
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
          </Pressable>
          <Pressable style={styles.cardfooter}>
            <TouchableOpacity
              onPress={() => setFaturabilgi(true)}
              style={styles.cardbutton}>
              <Image
                source={require('../../assets/icons/text.png')}
                resizeMode="stretch"
                style={{
                  width: 20,
                  height: 20,
                  marginRight: 5,
                }}
              />
              <Text style={styles.text}>Fatura Bilgileri</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cardbutton}>
              <Image
                source={require('../../assets/icons/pdf.png')}
                resizeMode="stretch"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
              <Text style={styles.text}>Sip. Sözleşmesi</Text>
            </TouchableOpacity>
          </Pressable>
        </View>
        <View style={styles.cardContainer}>
          <View style={styles.card}>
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
                <Text style={styles.leftinfotext}>Sipariş Tarihi </Text>
                <Text style={styles.leftinfotext}>Sipariş Drumu</Text>
                <Text style={styles.leftinfotext}>Sipariş Tutarı</Text>
              </View>
              <View style={styles.rightinfo}>
                <Text style={styles.leftinfotext}>: 25.01.2023 - 23:59</Text>
                <Text style={styles.durum}>: Siparişiniz Alındı</Text>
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
          </View>
          <View style={styles.cardfooter}>
            <TouchableOpacity
              onPress={() => setFaturabilgi(true)}
              style={styles.cardbutton}>
              <Image
                source={require('../../assets/icons/text.png')}
                resizeMode="stretch"
                style={{
                  width: 20,
                  height: 20,
                  marginRight: 5,
                }}
              />
              <Text style={styles.text}>Fatura Bilgileri</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cardbutton}>
              <Image
                source={require('../../assets/icons/pdf.png')}
                resizeMode="stretch"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
              <Text style={styles.text}>Sip. Sözleşmesi</Text>
            </TouchableOpacity>
          </View>
        </View> */}
      </ScrollView>

      {/* sipariş detayı modal */}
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
              Sipariş Detaylarım
            </Text>
          </LinearGradient>
          {orderContent.map((order) => (
            <View style={styles.modalView}>
              <ScrollView style={styles.modalbody}>
                <View style={styles.modalheader}>
                  <View>
                    <Text style={styles.durum}>
                      Sipariş No : {order.orderInfo.order_id}
                    </Text>
                    <Text style={styles.durum}>
                      Sipariş Tarihi : {order.orderInfo.createdat}
                    </Text>
                  </View>
                  <LinearGradient
                    colors={["#fda13d", "#ff3d4e"]}
                    style={styles.buttongradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <Pressable
                      onPress={() => setIptaletmodal(true)}
                      //   onPress={() => setModalDetay(!modalDetay)}
                    >
                      <Text
                        style={{
                          color: "#fff",
                          fontSize: 18,
                          fontWeight: "700",
                        }}
                      >
                        İptal Et
                      </Text>
                    </Pressable>
                  </LinearGradient>
                </View>
                {orderProduct.map((product, index) => (
                  <View style={styles.modalcard} key={index}>
                    <Text
                      style={[styles.durum, { margin: 10 }]}
                      numberOfLines={2}
                    >
                      {product.name}
                    </Text>
                    <View style={styles.card}>
                      <Image
                        source={{ uri: product.image }}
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
                          <Text style={styles.leftinfotext}>Sipariş Adet </Text>
                          <Text style={styles.leftinfotext}>Ürün Fiyatı</Text>
                          <Text style={styles.leftinfotext}>
                            Sipariş Durumu
                          </Text>
                          <Text style={styles.leftinfotext}>Satıcı</Text>
                        </View>
                        <View style={styles.rightinfo}>
                          <Text style={styles.leftinfotext}>
                            : {product.quantity}
                          </Text>
                          <Text style={styles.leftinfotext}>
                            : {product.price}
                          </Text>
                          <Text style={styles.leftinfotext}>
                            : {orderdetay.status}
                          </Text>
                          <Text style={styles.leftinfotext}>
                            : {orderdetay.seller_names}
                          </Text>
                        </View>
                      </View>
                      <Image
                        source={{ uri: product.sku_image }}
                        resizeMode="stretch"
                        style={{
                          width: 60,
                          height: 20,
                        }}
                      />
                    </View>

                    <View>
                      <View
                        style={{
                          backgroundColor: value,
                          borderColor: "lightgrey",
                          borderTopWidth: 1,
                          marginBottom: 10,
                          backgroundColor: "#fff",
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
                          placeholder="Sipariş Notu"
                        />
                      </View>
                    </View>
                    <View style={styles.modalcardfooter}>
                      <TouchableOpacity
                        onPress={() => setiadeetmodal(true)}
                        style={styles.sepet}
                      >
                        <Text style={styles.sepettext}>İade Et</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        onPress={() => {
                          setUrundegerlendir(true);
                          getOrderById(product.order_id);
                        }}
                        style={styles.saticiyasor}
                      >
                        <Image
                          source={require("../../assets/icons/text.png")}
                          resizeMode="stretch"
                          style={{
                            width: 20,
                            height: 20,
                            marginRight: 5,
                          }}
                        />
                        <Text style={styles.saticiyasortext}>Değerlendir</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => {
                          setSaticiyasor(true);
                          getOrderById(product.order_id);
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
                        <Text style={styles.saticiyasortext}>
                          Satıcıya Sor?
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}

                {/* <View style={styles.modalcard}>
                <Text style={[styles.durum, { margin: 10 }]} numberOfLines={2}>
                  Kablosuz Yaka Mikrofonu 3.5mm çok yönlü kondenser yaka
                  mikrofon
                </Text>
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
                  <View style={styles.cardbodyinfo}>
                    <View style={styles.leftinfo}>
                      <Text style={styles.leftinfotext}>Sipariş Adet </Text>
                      <Text style={styles.leftinfotext}>Ürün Fiyatı</Text>
                      <Text style={styles.leftinfotext}>Sipariş Durumu</Text>
                      <Text style={styles.leftinfotext}>Satıcı</Text>
                    </View>
                    <View style={styles.rightinfo}>
                      <Text style={styles.leftinfotext}>: 10</Text>
                      <Text style={styles.leftinfotext}>: 475,00</Text>
                      <Text style={styles.leftinfotext}>: Kargoda</Text>
                      <Text style={styles.leftinfotext}>: Alan Şanslı</Text>
                    </View>
                  </View>
                  <Image
                    source={require("../../assets/icons/account/hepsijet.png")}
                    resizeMode="stretch"
                    style={{
                      width: 60,
                      height: 20,
                    }}
                  />
                </View>

                <View>
                  <View
                    style={{
                      backgroundColor: value,
                      borderColor: "lightgrey",
                      borderTopWidth: 1,
                      marginBottom: 10,
                      backgroundColor: "#fff",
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
                      placeholder="Sipariş Notu"
                    />
                  </View>
                </View>
                <View style={styles.modalcardfooter}>
                  <TouchableOpacity
                    onPress={() => setiadeetmodal(true)}
                    style={styles.sepet}
                  >
                    <Text style={styles.sepettext}>İade Et</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setUrundegerlendir(true)}
                    style={styles.saticiyasor}
                  >
                    <Image
                      source={require("../../assets/icons/text.png")}
                      resizeMode="stretch"
                      style={{
                        width: 20,
                        height: 20,
                        marginRight: 5,
                      }}
                    />
                    <Text style={styles.saticiyasortext}>Değerlendir</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setSaticiyasor(true)}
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
              {orderProduct.map((ord) => (
                <View style={styles.hesaplama}>
                  <View style={styles.hesapalamaleft}>
                    <View>
                      <Text style={styles.hesaplamaleftText}>Ara Toplam </Text>
                      <Text style={styles.hesaplamaleftText}>Kupon</Text>
                    </View>
                    <View>
                      <Text style={styles.hesaplamarightText}>
                        : {ord.price}
                      </Text>
                      <Text style={styles.hesaplamarightText}>
                        : - {ord.coupon_value}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.hesapalamaleft}>
                    <Text style={styles.hesaplamaleftText}>Toplam </Text>
                    <Text style={styles.price}>
                      : {order.orderInfo.total}TL
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          ))}
        </SafeAreaView>
        {/* satıcıya sor */}
        {orderProduct.map((order) => (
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
                    <Text style={styles.urunadı}>{order.name}</Text>
                    <View style={styles.star}>
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[styles.starIcon, { tintColor: "#ffd700" }]}
                      />
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[styles.starIcon, { tintColor: "#ffd700" }]}
                      />
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[styles.starIcon, { tintColor: "#ffd700" }]}
                      />
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={styles.starIcon}
                      />
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={styles.starIcon}
                      />
                      <Text>3.0</Text>
                    </View>
                    <Text style={styles.urunadı}>{order.price} TL</Text>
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
        ))}
        {/* ürün değerlendir */}
        {orderProduct.map((order) => (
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
                    <Text style={styles.urunadı}>{order.name}</Text>
                    <View style={styles.star}>
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[styles.starIcon, { tintColor: "#ffd700" }]}
                      />
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[styles.starIcon, { tintColor: "#ffd700" }]}
                      />
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[styles.starIcon, { tintColor: "#ffd700" }]}
                      />
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={styles.starIcon}
                      />
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={styles.starIcon}
                      />
                      <Text>3.0</Text>
                    </View>
                    <Text style={styles.urunadı}>{order.price} TL</Text>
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
                      styles.star,
                      { alignSelf: "center", marginBottom: 20 },
                    ]}
                  >
                    <TouchableOpacity onPress={() => handleRating(1)}>
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[
                          styles.starIcon,
                          { tintColor: rating >= 1 ? "#ffd700" : "grey" },
                        ]}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleRating(2)}>
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[
                          styles.starIcon,
                          { tintColor: rating >= 2 ? "#ffd700" : "grey" },
                        ]}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleRating(3)}>
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[
                          styles.starIcon,
                          { tintColor: rating >= 3 ? "#ffd700" : "grey" },
                        ]}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleRating(4)}>
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[
                          styles.starIcon,
                          { tintColor: rating >= 4 ? "#ffd700" : "grey" },
                        ]}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleRating(5)}>
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[
                          styles.starIcon,
                          { tintColor: rating >= 5 ? "#ffd700" : "grey" },
                        ]}
                      />
                    </TouchableOpacity>
                    <Text>{rating}.0</Text>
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
                    colors={["#fda13d", "#ff3d4e"]}
                    style={styles.buttongradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <Pressable
                      onPress={() => setUrundegerlendir(!degerlendirmodal)}
                    >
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
                        seDegerlendirmeOnaylamodal(true);
                        postReview();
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
                  <Text style={[styles.modalText, { marginTop: 20 }]}>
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
        ))}

        {/* iade et  */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={iadeetmodal}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setiadeetmodal(!iadeetmodal);
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.firstmodalView}>
              <Dropdown
                style={styles.dropdown}
                data={kargoyunereye}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="İade Sebebinizi Seçin"
                searchPlaceholder="Search..."
                value={iadesebebi}
                onChange={(item) => {
                  setIadesebebi(item.value);
                }}
              />

              <Dropdown
                style={styles.dropdown}
                data={dataiadesebebi}
                labelField="label"
                valueField="value"
                placeholder="Ürün Korgo Şubesine Teslim Edeceğim"
                searchPlaceholder="Search..."
                value={kargonereye}
                onChange={(item) => {
                  setKargonereye(item.value);
                }}
              />

              <Dropdown
                style={styles.dropdown}
                data={iademiktarı}
                labelField="label"
                valueField="value"
                placeholder="İade Miktarı Seçin"
                searchPlaceholder="Search..."
                value={iademiktarıı}
                onChange={(item) => {
                  setIademiktarı(item.value);
                }}
              />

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
                  <Pressable onPress={() => setiadeetmodal(!iadeetmodal)}>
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
                  <TouchableOpacity onPress={() => setiadeonayla(true)}>
                    <Text
                      style={{ fontSize: 18, color: "#fff", fontWeight: "600" }}
                    >
                      Devam Et
                    </Text>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            </View>
          </View>
          <Modal
            animationType="slide"
            transparent={true}
            visible={iadeonayla}
            onRequestClose={() => {
              Alert.alert("Modal has been closed.");
              setiadeonayla(!iadeonayla);
            }}
          >
            <View style={styles.centeredView}>
              <View style={styles.firstmodalView}>
                <Image
                  source={require("../../assets/icons/account/hepsijet.png")}
                  resizeMode="stretch"
                  style={{
                    width: 120,
                    height: 40,
                    borderRadius: 10,
                    marginRight: 2,
                  }}
                />
                <Text
                  style={[
                    styles.modalText,
                    { marginTop: 20, textAlign: "center", fontWeight: "bold" },
                  ]}
                >
                  Ürününüzü aşağıdaki iade kodu ile kargo firmasına teslim
                  edebilirsiniz.
                </Text>
                <View
                  style={{
                    borderWidth: 1,
                    borderColor: "darkgrey",
                    padding: 10,
                    borderRadius: 5,
                    marginTop: 10,
                    marginBottom: 10,
                    width: 250,
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      textAlign: "center",
                      fontWeight: "bold",
                      fontSize: 16,
                    }}
                  >
                    IADE-2452154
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
                    <Pressable onPress={() => setiadeonayla(!iadeonayla)}>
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
                    <TouchableOpacity onPress={() => setIaedeolustu(true)}>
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
            </View>
            <Modal
              animationType="slide"
              transparent={true}
              visible={iadeolustu}
              onRequestClose={() => {
                Alert.alert("Modal has been closed.");
                setIaedeolustu(!iadeolustu);
              }}
            >
              <View style={styles.centeredView}>
                <View style={styles.firstmodalView}>
                  <Image
                    source={require("../../assets/icons/okey.png")}
                    resizeMode="center"
                    style={{
                      width: 50,
                      height: 50,
                      marginBottom: 20,
                    }}
                  />
                  <Text style={styles.modalText}>
                    İade Başarıyla Oluşturuldu
                  </Text>

                  <LinearGradient
                    colors={["#fda13d", "#ff3d4e"]}
                    style={styles.buttongradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <Pressable
                      onPress={() =>
                        setIaedeolustu(!iadeolustu) ||
                        setiadeonayla(false) ||
                        setiadeetmodal(false)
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
            </Modal>
          </Modal>
        </Modal>

        {/* iptal et */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={iptaletmpodal}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setIptaletmodal(!iptaletmpodal);
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.firstmodalView}>
              <Image
                source={require("../../assets/icons/error.png")}
                resizeMode="stretch"
                style={{
                  width: 70,
                  height: 70,
                }}
              />
              <Text
                style={[
                  styles.modalText,
                  {
                    marginTop: 20,
                    textAlign: "center",
                    fontWeight: "bold",
                    marginBottom: 20,
                  },
                ]}
              >
                Siparişinizi “İptal “etmek istediğinize eminmisiniz?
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
                  <Pressable onPress={() => setIptaletmodal(!iptaletmpodal)}>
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
                  <TouchableOpacity onPress={() => setIptalonay(true)}>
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
          </View>
          <Modal
            animationType="slide"
            transparent={true}
            visible={iptalonay}
            onRequestClose={() => {
              Alert.alert("Modal has been closed.");
              setIptalonay(!iptalonay);
            }}
          >
            <View style={styles.centeredView}>
              <View style={styles.firstmodalView}>
                <Image
                  source={require("../../assets/icons/okey.png")}
                  resizeMode="center"
                  style={{
                    width: 50,
                    height: 50,
                    marginBottom: 10,
                  }}
                />
                <Text
                  style={[
                    styles.modalText,
                    {
                      marginTop: 20,
                      textAlign: "center",
                      fontWeight: "bold",
                      marginBottom: 15,
                    },
                  ]}
                >
                  Siparişiniz başarıyla “İptal Edildi”
                </Text>
                <Text
                  style={[
                    styles.modalText,
                    {
                      textAlign: "center",

                      marginBottom: 20,
                    },
                  ]}
                >
                  Ödemeniz en geç 24 saat içerisinde kartınıza iade edilecektir.
                </Text>
                <LinearGradient
                  colors={["#fda13d", "#ff3d4e"]}
                  style={styles.buttongradient}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                >
                  <Pressable
                    onPress={() =>
                      setIptalonay(!iptalonay) ||
                      setIptaletmodal(false) ||
                      setModalDetay(false)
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
          </Modal>
        </Modal>
      </Modal>

      {/* fatura bilgileri modal */}
      {/* <Modal
        animationType="slide"
        transparent={true}
        visible={modalFaturabilgi}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setFaturabilgi(!modalFaturabilgi);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.ortamodalView}>
            <View
              style={{
                backgroundColor: "lightgrey",
                padding: 10,
                alignItems: "center",
                borderTopLeftRadius: 10,
                borderTopRightRadius: 10,
              }}
            >
              <Text
                style={{ fontSize: 16, color: "#424242", fontWeight: "bold" }}
              >
                Fatura Bilgileri
              </Text>
            </View>
            <View style={styles.ortamodaltextgroup}>
              <Text style={styles.ortamodaltextgroupleft}>Ünvan</Text>
              <Text style={styles.ortamodaltextgroupright}>
                : Yapı Sepeti Elektronik Ticaret ve Bilişim Hizmetleri Anonim
                Şirketi
              </Text>
            </View>
            <View style={styles.ortamodaltextgroup}>
              <Text style={styles.ortamodaltextgroupleft}>Vergi No</Text>
              <Text style={styles.ortamodaltextgroupright}>
                : {orderContent[0].orderInfo}
              </Text>
            </View>
            <View style={styles.ortamodaltextgroup}>
              <Text style={styles.ortamodaltextgroupleft}>Vergi Daire</Text>
              <Text style={styles.ortamodaltextgroupright}>: Şişli</Text>
            </View>
            <View style={styles.ortamodaltextgroup}>
              <Text style={styles.ortamodaltextgroupleft}>Adres</Text>
              <Text style={styles.ortamodaltextgroupright}>
                : Parsana Mah.Zümrütova Sk. NO:1/2 Selçuklu/KONYA
              </Text>
            </View>

            <LinearGradient
              colors={["#fda13d", "#ff3d4e"]}
              style={styles.buttongradient}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
            >
              <Pressable onPress={() => setFaturabilgi(!modalFaturabilgi)}>
                <Text
                  style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}
                >
                  Kapat
                </Text>
              </Pressable>
            </LinearGradient>
          </View>
        </View>
      </Modal> */}

      {orderContent.map((order, index) => (
        <Modal
          key={index}
          animationType="slide"
          transparent={true}
          visible={modalFaturabilgi}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setFaturabilgi(!modalFaturabilgi);
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.ortamodalView}>
              <View
                style={{
                  backgroundColor: "lightgrey",
                  padding: 10,
                  alignItems: "center",
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
              >
                <Text
                  style={{ fontSize: 16, color: "#424242", fontWeight: "bold" }}
                >
                  Fatura Bilgileri
                </Text>
              </View>
              <View style={styles.ortamodaltextgroup}>
                <Text style={styles.ortamodaltextgroupleft}>Ünvan</Text>
                <Text style={styles.ortamodaltextgroupright}>
                  : {orderdetay.seller_names}
                </Text>
              </View>
              <View style={styles.ortamodaltextgroup}>
                <Text style={styles.ortamodaltextgroupleft}>Vergi No</Text>
                <Text style={styles.ortamodaltextgroupright}>
                  : {order.orderInfo.tax_no}
                </Text>
              </View>
              <View style={styles.ortamodaltextgroup}>
                <Text style={styles.ortamodaltextgroupleft}>Vergi Daire</Text>
                <Text style={styles.ortamodaltextgroupright}>
                  : {order.orderInfo.tax_office}
                </Text>
              </View>
              <View style={styles.ortamodaltextgroup}>
                <Text style={styles.ortamodaltextgroupleft}>Adres</Text>
                <Text style={styles.ortamodaltextgroupright}>
                  : {order.orderInfo.paymnet_addr}
                </Text>
              </View>

              <LinearGradient
                colors={["#fda13d", "#ff3d4e"]}
                style={styles.buttongradient}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
              >
                <Pressable onPress={() => setFaturabilgi(!modalFaturabilgi)}>
                  <Text
                    style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}
                  >
                    Kapat
                  </Text>
                </Pressable>
              </LinearGradient>
            </View>
          </View>
        </Modal>
      ))}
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
  body: {
    flex: 1,
    padding: 10,
  },
  cardContainer: {
    backgroundColor: "#fff",
    borderColor: "darkgrey",
    borderWidth: 1,
    borderRadius: 10,

    marginBottom: 10,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
  },
  cardbodyinfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 5,
  },
  leftinfo: {
    marginRight: 5,
  },
  leftinfotext: {
    fontSize: 14,
    fontWeight: "600",
    color: "#424242",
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
    justifyContent: "center",
    marginTop: 10,
  },
  cardbutton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
    borderWidth: 1,
    borderColor: "lightgrey",
    backgroundColor: "#fff",
    borderRadius: 5,
    margin: 5,
  },
  text: {
    color: "#424242",
    fontSize: 14,
  },
  centeredViewpuan: {
    flex: 1,
    backgroundColor: "#fff",
  },
  modalView: {
    backgroundColor: "white",
    borderRadius: 20,

    width: "100%",
    marginBottom: 20,
    flex: 1,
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modalbody: {
    flex: 1,
    marginBottom: 10,
    padding: 10,
  },
  modalcard: {
    backgroundColor: "#fff",
    borderColor: "darkgrey",
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
  },
  cizgi: {
    borderColor: "lightgrey",
    borderWidth: 1,
  },
  modalcardfooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginTop: 20,
    marginBottom: 20,
  },
  sepet: {
    backgroundColor: "#f22f2a",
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
  hesaplama: {
    backgroundColor: "#fff",
    width: "100%",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 6.65,

    elevation: 6,

    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    padding: 10,
  },
  hesapalamaleft: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  hesaplamaleftText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#424242",
  },
  hesaplamarightText: {
    fontSize: 16,
    color: "#252525",
  },
  price: {
    fontSize: 22,
    color: "#252525",
    fontWeight: "bold",
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },
  ortamodalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 0,
    // alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  ortamodaltextgroup: {
    flexDirection: "row",
    alignItems: "flex-start",
    margin: 5,
    width: "90%",
  },
  ortamodaltextgroupleft: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#424242",
    width: "30%",
  },
  ortamodaltextgroupright: {
    fontSize: 16,
    width: "70%",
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
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  checkbox: {
    marginBottom: 10,
    width: 25,
    height: 25,
  },
  label: {
    marginBottom: 10,
    fontSize: 14,
    marginLeft: 5,
  },
  dropdown: {
    height: 45,
    width: 250,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 2,
    marginRight: 5,
    marginTop: 10,
    marginBottom: 10,
  },
});

export default SiparislerimScreen;
