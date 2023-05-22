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
  Pressable,
  Alert,
  Modal,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import CheckBox from "@react-native-community/checkbox";
import { Dropdown } from "react-native-element-dropdown";

const dataiadesebebi = [
  { label: "1", value: "1" },
  { label: "2", value: "2" },
  { label: "3", value: "3" },
  { label: "4", value: "4" },
  { label: "5", value: "5" },
  { label: "6", value: "6" },
];
const kargoyunereye = [
  { label: "Ürün Korgo Şubesine Teslim Edeceğim", value: "1" },
  { label: "Ürün Mağazaya Teslim Edeceğim", value: "2" },
];

const iademiktarı = [
  { label: "İade Miktarı Seçin", value: "1" },
  { label: " ikinci İade Miktarı Seçin", value: "2" },
];

// Yanlış ürün sipariş verdim. Fazla ürün sipariş verdim. Kargo süresi çok uzun. Ürün fiyatı pahalı.
// Güven sorunu yaşıyorum. Satıcının talebi üzerine.

const iptalsebebi = [
  { label: "Yanlış ürün sipariş verdim.", value: "1" },
  { label: "Fazla ürün sipariş verdim.", value: "2" },
  { label: "Kargo süresi çok uzun.", value: "3" },
  { label: "Ürün fiyatı pahalı.", value: "4" },
  { label: "Güven sorunu yaşıyorum.", value: "5" },
  { label: "Satıcının talebi üzerine.", value: "6" },
];
// ürün detayı kartı
const Card = ({
  siparismodalwork,
  setUrundegerlendir,
  setSaticiyasor,
  setKargomodal,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const handlePress = () => {
    setIsPressed(!isPressed);
  };
  return (
    <Pressable
      style={[
        styles.newcard,
        { backgroundColor: isPressed ? "#E8F8FF" : "#fff" },
      ]}
      onPress={handlePress}
    >
      <Text numberOfLines={2} style={styles.newcardproductname}>
        Ürün Adı Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo
        molestiae veritatis, minus magnam incidunt voluptatum dolorem ratione
        dolores tempore saepe!
      </Text>

      <View style={styles.card}>
        <Image
          // source={{ uri: product.image }}
          source={require("../../assets/image/home/superfiyat1.jpeg")}
          resizeMode="stretch"
          style={{
            width: 65,
            height: 65,
            borderRadius: 10,
            marginRight: 5,
          }}
        />
        <View style={styles.cardbodyinfo}>
          <View style={styles.leftinfo}>
            <Text style={styles.leftinfotext}>Sipariş Adeti </Text>
            <Text style={styles.leftinfotext}>Ürün Desi</Text>
            <Text style={styles.leftinfotext}>Ürün Fiyatı</Text>
            <Text style={styles.leftinfotext}>Sipariş Tutarı</Text>
          </View>
          <View style={styles.rightinfo}>
            <Text style={styles.leftinfotext}>: 10</Text>
            <Text style={styles.leftinfotext}>: 5</Text>
            <Text style={styles.leftinfotext}>: 11212 TL</Text>
            <Text style={styles.leftinfotext}>: 122323 TL</Text>
          </View>
        </View>
        <View style={styles.newcardright}>
          <LinearGradient
            colors={["#BC2DFF", "#992DFF"]}
            style={styles.buttongradient}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <Pressable
              onPress={() => setUrundegerlendir(true)}
              //   onPress={() => setModalDetay(!modalDetay)}
            >
              <Text
                style={{
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: "700",
                }}
              >
                Değerlendir
              </Text>
            </Pressable>
          </LinearGradient>
          <LinearGradient
            colors={["#3AADFC", "#3A83FC"]}
            style={styles.buttongradient}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <Pressable onPress={() => setSaticiyasor(true)}>
              <Text
                style={{
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: "700",
                }}
              >
                Satıcıya Sor
              </Text>
            </Pressable>
          </LinearGradient>
          <Pressable onPress={() => setKargomodal(true)}>
            <Image
              // source={{ uri: product.image }}
              source={require("../../assets/icons/hepsijet-kargo.png")}
              resizeMode="stretch"
              style={{
                width: 75,
                height: 50,
                zIndex: 1,
              }}
            />
          </Pressable>
        </View>
        {/* <Image
      source={{ uri: product.sku_image }}
      resizeMode="stretch"
      style={{
        width: 60,
        height: 20,
      }}
    /> */}
      </View>

      <TouchableOpacity
        style={styles.newcardfooter}
        onPress={() => siparismodalwork(true)}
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
        <Text style={styles.newcardproductname}>Sipariş Notu</Text>
      </TouchableOpacity>
    </Pressable>
  );
};

const SiparislerimScreen = ({ navigation }) => {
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
  const [alttagid, setAlttagid] = useState("");
  const [filtre, setFiltre] = useState(5);
  const [dokunModal, setDokunmodal] = useState(true);
  const [siparisnotModal, setSiparisnotmodal] = useState(false);
  const [priceModal, setPriceModal] = useState(false);
  const [kargoModal, setKargomodal] = useState(false);
  const [iptalsebebiset, setIptalsebebi] = useState("");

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
    console.log(filtered);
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
        console.log(data);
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
  // console.log(orderContent);
  console.log(
    "-----------------------------------------------------------------------------------------"
  );
  // console.log(orderProduct);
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

  // const groupedProducts = {};
  // orderContent.forEach((product) => {
  //   const sellerName = orderContent?.seller.name;
  //   if (!groupedProducts[sellerName]) {
  //     groupedProducts[sellerName] = [];
  //   }
  //   groupedProducts[sellerName].push(product);
  // });

  const siparismodalwork = (what) => {
    console.log("çalıştımı");
    if (what) {
      setSiparisnotmodal(true);
    } else {
      setSiparisnotmodal(false);
    }
  };
 
  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          opacity: modalFaturabilgi ? 0.2 : 1,
        },
      ]}
    >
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
          Siparişlerim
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
            onPress={() => handleFilter(5) || setFiltre(5)}
          >
            <Text
              style={{
                color: filtre === 5 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              Tümü
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(0) || setFiltre(0)}
          >
            <Text
              style={{
                color: filtre === 0 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              Siparişiniz Alındı
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(1) || setFiltre(1)}
          >
            <Text
              style={{
                color: filtre === 1 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              Hazırlanıyor
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(2) || setFiltre(2)}
          >
            <Text
              style={{
                color: filtre === 2 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              İptal Edildi
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(3) || setFiltre(3)}
          >
            <Text
              style={{
                color: filtre === 3 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              Teslim Edildi{" "}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => handleFilter(4) || setFiltre(4)}
          >
            <Text
              style={{
                color: filtre === 4 ? "#ff6000" : "#333333",
                fontWeight: "600",
              }}
            >
              Tamamlananlar
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <ScrollView style={styles.body}>
        <View>
          {/* **************** */}
          {filteredData.length > 0
            ? filteredData.map((order) => (
                <View key={order.order_id} style={styles.cardContainer}>
                  <Pressable style={styles.firstcard}>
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
                    </View>
                    {/* <Image
                  // source={require("../../assets/image/home/superfiyat1.jpeg")}
                  source={{ uri: order.image }}
                  resizeMode="stretch"
                  style={{
                    width: 65,
                    height: 65,
                    borderRadius: 10,
                    marginRight: 2,
                  }}
                /> */}
                    <View style={styles.cardbodyinfo}>
                      <View style={styles.leftinfo}>
                        <Text style={styles.leftinfotext}>Sipariş No</Text>
                        <Text style={styles.leftinfotext}>Sipariş Tarihi</Text>
                        <Text style={styles.leftinfotext}>Sipariş Tutarı</Text>
                      </View>
                      <View style={styles.rightinfo}>
                        <Text style={styles.leftinfotext}>
                          : {order.order_id}
                        </Text>
                        <Text style={styles.leftinfotext}>
                          : {order.createdat}
                        </Text>
                        <Text style={styles.leftinfotext}>
                          : {order.total}₺
                        </Text>
                      </View>
                    </View>

                    <View style={styles.righticoncontainer}>
                      <TouchableOpacity
                        onPress={() => {
                          setModalDetay(true);
                          getOrderById(order.order_id);
                          setorderDetay(order);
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
                            ? setAlttagid(order.order_id)
                            : alttagid !== order.order_id
                            ? setAlttagid(order.order_id)
                            : setAlttagid("")
                        }
                      >
                        <Image
                          source={require("../../assets/icons/updown.png")}
                          resizeMode="stretch"
                          style={{
                            width: 20,
                            height: 20,
                            marginTop: 25,
                            tintColor: "#4D4D4D",
                          }}
                        />
                      </TouchableOpacity>
                    </View>
                  </Pressable>
                  {alttagid === order.order_id && (
                    <View style={styles.alttagcontainer}>
                      <View style={styles.alttagheader}>
                        <Text style={styles.alttagheadertext}>Satıcı</Text>
                        <Text style={styles.alttagheadertext}>
                          Sipariş Durumu
                        </Text>
                      </View>
                      <View style={styles.alttagheaderbody}>
                        <View>
                          <Text style={styles.alttagheaderbodytext}>
                            {order?.seller_names}
                          </Text>
                        </View>

                        <Text style={styles.alttagheaderbodytext}>
                          {order.status}
                        </Text>
                      </View>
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
                            source={require("../../assets/icons/faturaadreslerim.png")}
                            resizeMode="stretch"
                            style={{
                              width: 20,
                              height: 20,
                              marginRight: 5,
                            }}
                          />
                          <Text style={styles.text}>Fatura Adresi</Text>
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
                      <TouchableOpacity style={styles.cardbutton}>
                        <Image
                          source={require("../../assets/icons/homeadres.png")}
                          resizeMode="stretch"
                          style={{
                            width: 25,
                            height: 25,
                          }}
                        />
                        <Text style={styles.text}>Teslimat Adresi</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              ))
            : orderList.map((order) => (
                <View key={order.order_id} style={styles.cardContainer}>
                  <Pressable style={styles.firstcard}>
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
                    </View>
                    {/* <Image
                      // source={require("../../assets/image/home/superfiyat1.jpeg")}
                      source={{ uri: order.image }}
                      resizeMode="stretch"
                      style={{
                        width: 65,
                        height: 65,
                        borderRadius: 10,
                        marginRight: 2,
                      }}
                    /> */}
                    <View style={styles.cardbodyinfo}>
                      <View style={styles.leftinfo}>
                        <Text style={styles.leftinfotext}>Sipariş No</Text>
                        <Text style={styles.leftinfotext}>Sipariş Tarihi</Text>
                        <Text style={styles.leftinfotext}>Sipariş Tutarı</Text>
                      </View>
                      <View style={styles.rightinfo}>
                        <Text style={styles.leftinfotext}>
                          : {order.order_id}
                        </Text>
                        <Text style={styles.leftinfotext}>
                          : {order.createdat}
                        </Text>
                        <Text style={styles.leftinfotext}>
                          : {order.total}₺
                        </Text>
                      </View>
                    </View>

                    <View style={styles.righticoncontainer}>
                      <TouchableOpacity
                        onPress={() => {
                          setModalDetay(true);
                          getOrderById(order.order_id);
                          setorderDetay(order);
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
                            ? setAlttagid(order.order_id)
                            : alttagid !== order.order_id
                            ? setAlttagid(order.order_id)
                            : setAlttagid("")
                        }
                      >
                        <Image
                          source={require("../../assets/icons/updown.png")}
                          resizeMode="stretch"
                          style={{
                            width: 20,
                            height: 20,
                            marginTop: 25,
                            tintColor: "#4D4D4D",
                          }}
                        />
                      </TouchableOpacity>
                    </View>
                  </Pressable>
                  {alttagid === order.order_id && (
                    <View style={styles.alttagcontainer}>
                      <View style={styles.alttagheader}>
                        <Text style={styles.alttagheadertext}>Satıcı</Text>
                        <Text style={styles.alttagheadertext}>
                          Sipariş Durumu
                        </Text>
                      </View>
                      <View style={styles.alttagheaderbody}>
                        <View>
                          <Text style={styles.alttagheaderbodytext}>
                            {order?.seller_names}
                          </Text>
                        </View>

                        <Text style={styles.alttagheaderbodytext}>
                          {order.status}
                        </Text>
                      </View>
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
                            source={require("../../assets/icons/faturaadreslerim.png")}
                            resizeMode="stretch"
                            style={{
                              width: 20,
                              height: 20,
                              marginRight: 5,
                            }}
                          />
                          <Text style={styles.text}>Fatura Adresi</Text>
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
                          source={require("../../assets/icons/homeadres.png")}
                          resizeMode="stretch"
                          style={{
                            width: 25,
                            height: 25,
                          }}
                        />
                        <Text style={styles.text}>Teslimat Adresi</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                  {/* <View style={styles.cardfooter}>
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
                  </View> */}
                </View>
              ))}
        </View>
      </ScrollView>

      {/* sipariş detayı modal */}
      <Modal
        animationType="fade"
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
              onPress={() => setModalDetay(!modalDetay)}
              style={styles.iconcontainer}
            >
              <Image
                source={require("../../assets/icons/newleft.png")}
                style={styles.newlefticon}
              />
            </TouchableOpacity>
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
              Siparişlerim
            </Text>
            <Text></Text>
          </LinearGradient>
          {/* {orderContent.map((order) => ( */}
          <View style={styles.modalView}>
            <ScrollView style={styles.modalbody}>
              <View style={{ marginBottom: 50 }}>
                <View style={styles.newheadercard}>
                  <View style={styles.newheaderleft}>
                    <Text style={styles.newheaedrtext}>Alankarlı</Text>
                  </View>
                  <View style={styles.newheaderright}>
                    <Text style={styles.newheaderrighttext}>
                      Siparişiniz Alındı
                    </Text>
                    <LinearGradient
                      colors={["#Ff4242", "#D90000"]}
                      style={styles.newheaderbuttongradient}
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
                            fontSize: 14,
                            fontWeight: "700",
                          }}
                        >
                          İptal Et
                        </Text>
                      </Pressable>
                    </LinearGradient>
                  </View>
                </View>
                <Card
                  siparismodalwork={siparismodalwork}
                  setUrundegerlendir={setUrundegerlendir}
                  setSaticiyasor={setSaticiyasor}
                  setKargomodal={setKargomodal}
                />
                <Card
                  siparismodalwork={siparismodalwork}
                  setUrundegerlendir={setUrundegerlendir}
                  setSaticiyasor={setSaticiyasor}
                  setKargomodal={setKargomodal}
                />
                <View style={styles.newheadercard}>
                  <View style={styles.newheaderleft}>
                    <Text style={styles.newheaedrtext}>Yapı Sepeti</Text>
                  </View>
                  <View style={styles.newheaderright}>
                    <Text
                      style={[styles.newheaderrighttext, { color: "#28A884" }]}
                    >
                      Teslim Edildi
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Pressable
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: "#fff",
                          padding: 10,
                          borderRadius: 10,
                        }}
                      >
                        <Image
                          source={require("../../assets/icons/pdf.png")}
                          resizeMode="stretch"
                          style={{
                            width: 15,
                            height: 15,
                            marginRight: 5,
                          }}
                        />
                        <Text
                          style={{
                            color: "#333333",
                            fontSize: 14,
                            fontWeight: "700",
                          }}
                        >
                          Fatura
                        </Text>
                      </Pressable>
                      <LinearGradient
                        colors={["#Ff8431", "#FF4B31"]}
                        style={styles.newheaderbuttongradient}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                      >
                        <Pressable
                          onPress={() => setiadeetmodal(true)}
                          //   onPress={() => setModalDetay(!modalDetay)}
                        >
                          <Text
                            style={{
                              color: "#fff",
                              fontSize: 14,
                              fontWeight: "700",
                            }}
                          >
                            İade Et
                          </Text>
                        </Pressable>
                      </LinearGradient>
                    </View>
                  </View>
                </View>
                <Card
                  siparismodalwork={siparismodalwork}
                  setUrundegerlendir={setUrundegerlendir}
                  setSaticiyasor={setSaticiyasor}
                  setKargomodal={setKargomodal}
                />
                <Card
                  siparismodalwork={siparismodalwork}
                  setUrundegerlendir={setUrundegerlendir}
                  setSaticiyasor={setSaticiyasor}
                  setKargomodal={setKargomodal}
                />
              </View>

              {/* {orderProduct.map((product, index) => (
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
                        <Text style={styles.leftinfotext}>Sipariş Durumu</Text>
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
                      <Text style={styles.saticiyasortext}>Satıcıya Sor?</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))} */}
            </ScrollView>
          </View>
        </SafeAreaView>
        {/* satıcıya sor */}
        {orderProduct?.map((order) => (
          <Modal
            animationType="slide"
            transparent={true}
            visible={saticiyasor}
            onRequestClose={() => {
              Alert.alert("Modal has been closed.");
              setSaticiyasor(!saticiyasor);
            }}
          >
            <View style={styles.saticiyasorview}>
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
        {orderProduct?.map((order) => (
          <Modal
            animationType="slide"
            transparent={true}
            visible={degerlendirmodal}
            onRequestClose={() => {
              setUrundegerlendir(!degerlendirmodal);
            }}
          >
            <View style={styles.urundegerlendirview}>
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
          <View style={styles.iptalmodalview}>
            <View style={styles.iptalmodalicerikvier}>
              <Text
                style={[
                  styles.modalText,
                  {
                    fontWeight: "bold",
                  },
                ]}
              >
                İade Sebebini seçin
              </Text>
              <Dropdown
                style={styles.dropdown}
                data={iptalsebebi}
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
              <Text
                style={[
                  styles.modalText,
                  {
                    fontWeight: "bold",
                  },
                ]}
              >
                İade Miktarını Seçiniz
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 1,
                  borderColor: "lightgrey",
                  padding: 0,
                  borderRadius: 10,
                  marginTop: 10,
                  shadowColor: "#000",
                  shadowOffset: {
                    width: 0,
                    height: 1,
                  },
                  shadowOpacity: 0.2,
                  shadowRadius: 1.41,

                  elevation: 2,
                  backgroundColor: "#fff",
                  marginBottom: 20,
                }}
              >
                <TextInput
                  placeholder="Miktar Belirtin"
                  style={{
                    width: "50%",
                    backgroundColor: "#fff",
                    padding: 10,
                    borderTopLeftRadius: 10,
                    borderBottomLeftRadius: 10,
                    color: "#333333",
                  }}
                />
                <Dropdown
                  style={{
                    height: 45,
                    width: "50%",
                    backgroundColor: "white",
                    padding: 15,
                    borderLeftWidth: 1,
                    borderColor: "lightgrey",
                    borderTopRightRadius: 10,
                    borderBottomRightRadius: 10,
                  }}
                  data={dataiadesebebi}
                  labelField="label"
                  valueField="value"
                  placeholder="Tümü"
                  searchPlaceholder="Search..."
                  value={kargonereye}
                  onChange={(item) => {
                    setKargonereye(item.value);
                  }}
                />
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
                  <Pressable onPress={() => setiadeetmodal(!iadeetmodal)}>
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
            visible={iadeonayla}
            onRequestClose={() => {
              Alert.alert("Modal has been closed.");
              setiadeonayla(!iadeonayla);
            }}
          >
            <View style={styles.iptalmodalview}>
              <View style={styles.iptalmodalicerikvier}>
                <Image
                  source={require("../../assets/icons/account/hepsijet.png")}
                  resizeMode="stretch"
                  style={{
                    width: 120,
                    height: 40,
                    borderRadius: 10,
                    marginRight: 2,
                    alignSelf: "center",
                  }}
                />
                <Text
                  style={[
                    styles.modalText,
                    {
                      marginTop: 20,
                      textAlign: "center",
                      fontWeight: "500",
                      alignSelf: "center",
                      color: "#333333",
                    },
                  ]}
                >
                  Ürünü aşağıdaki
                  <Text
                    style={{
                      marginTop: 20,
                      textAlign: "center",
                      fontWeight: "700",
                      alignSelf: "center",
                      color: "#333333",
                    }}
                  >
                    {" "}
                    Kargo Referans Kodu{" "}
                  </Text>
                  ile kargo şubesine 3 Gün içerisinde ücretsiz teslim
                  edebilirsiniz.
                </Text>
                <View
                  style={{
                    borderWidth: 1,
                    borderColor: "lightgrey",
                    padding: 10,
                    borderRadius: 10,
                    marginTop: 10,
                    marginBottom: 10,
                    width: 250,
                    alignItems: "center",
                    alignSelf: "center",
                  }}
                >
                  <Text
                    style={{
                      textAlign: "center",
                      fontWeight: "500",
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
                        Kapat
                      </Text>
                    </Pressable>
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
          <View style={styles.iptalmodalview}>
            <View style={styles.iptalmodalicerikvier}>
              <Text
                style={[
                  styles.modalText,
                  {
                    marginTop: 20,
                    fontWeight: "bold",
                    marginBottom: 10,
                  },
                ]}
              >
                İptal Sebebini seçin
              </Text>
              <Dropdown
                style={styles.iptaldropdown}
                data={iptalsebebi}
                search={false}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="Seçiniz"
                value={iptalsebebiset}
                onChange={(item) => {
                  setIptalsebebi(item.value);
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
                  <Pressable onPress={() => setIptaletmodal(!iptaletmpodal)}>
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
            <View style={styles.iptalmodalview}>
              <View style={styles.iptalmodalicerikvier}>
                <Image
                  source={require("../../assets/icons/okey.png")}
                  resizeMode="center"
                  style={{
                    width: 50,
                    height: 50,
                    marginBottom: 10,
                    alignSelf: "center",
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
                      alignSelf: "center",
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
                      alignSelf: "center",
                      marginBottom: 20,
                    },
                  ]}
                >
                  Ödemeniz en geç 24 saat içerisinde kartınıza iade edilecektir.
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    marginBottom: 5,
                  }}
                >
                  <Image
                    source={require("../../assets/icons/nokta.webp")}
                    style={{
                      width: 5,
                      height: 5,
                      tintColor: "grey",
                      marginRight: 10,
                      marginTop: 5,
                    }}
                    resizeMode="stretch"
                  />
                  <Text style={{ color: "grey", fontSize: 12 }}>
                    Geri ödemenizin kredi kartınıza yansıma süresi banka
                    anlaşmanıza bağlı olarak 2-3 iş gününü bulabilmektedir.
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    marginBottom: 10,
                  }}
                >
                  <Image
                    source={require("../../assets/icons/nokta.webp")}
                    style={{
                      width: 5,
                      height: 5,
                      tintColor: "grey",
                      marginRight: 10,
                      marginTop: 5,
                    }}
                    resizeMode="stretch"
                  />
                  <Text style={{ color: "grey", fontSize: 12 }}>
                    Geri ödemenizin 48 saat sonrasında kredi kartınıza iade
                    edilmemişse lütfen önce bankanızla sonrasında bizimle
                    iletişime geçmeyi unutmayın.
                  </Text>
                </View>
                <LinearGradient
                  colors={["#fda13d", "#ff3d4e"]}
                  style={styles.buttongradient}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                >
                  <Pressable
                    onPress={() =>
                      setIptalonay(!iptalonay) || setIptaletmodal(false)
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

        {/* dokun modalı */}
        <Modal
          animationType="none"
          transparent={true}
          onBackdropPress={() => setDokunmodal(!dokunModal)}
          // backdropColor="rgba(0,0,0,0.5)"
          visible={dokunModal}
          onRequestClose={() => setDokunmodal(!dokunModal)}
        >
          <Pressable
            onPress={() => setDokunmodal(!dokunModal)}
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                source={require("../../assets/icons/dokun.png")}
                style={{
                  width: 80,
                  height: 80,
                  tintColor: "#fff",
                }}
                resizeMode="stretch"
              />
              <View>
                <Text
                  style={{
                    color: "#fff",
                    fontWeight: "700",
                    fontSize: 20,
                    textAlign: "center",
                    marginLeft: 5,
                  }}
                >
                  Seçmek için
                </Text>
                <Text
                  style={{
                    color: "#fff",
                    fontWeight: "700",
                    fontSize: 20,
                    textAlign: "center",
                    marginLeft: 5,
                  }}
                >
                  1 sn dokunun
                </Text>
              </View>
            </View>
          </Pressable>
        </Modal>
        {/* siparis notu modalı */}
        <Modal
          animationType="fade"
          transparent={true}
          onBackdropPress={() => setSiparisnotmodal(!siparisnotModal)}
          // backdropColor="rgba(0,0,0,0.5)"
          visible={siparisnotModal}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setSiparisnotmodal(!siparisnotModal);
          }}
        >
          <Pressable
            onPress={() => setSiparisnotmodal(!siparisnotModal)}
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "flex-end",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
            }}
          >
            <View
              style={{
                width: "100%",
                backgroundColor: "#fff",
                minHeight: 250,
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                padding: 20,
              }}
            >
              <View
                style={{
                  borderColor: "lightgrey",
                  borderWidth: 3,
                  alignSelf: "center",
                  width: 60,
                  marginBottom: 20,
                  borderRadius: 50,
                  marginTop: 10,
                }}
              />
              <Text
                style={{
                  color: "#333333",
                  fontWeight: "700",
                  alignSelf: "center",
                  fontSize: 16,
                }}
              >
                Sipariş Notu
              </Text>
              <Text
                style={{
                  color: "#333333",
                  fontWeight: "500",
                  alignSelf: "flex-start",
                  fontSize: 14,
                  marginTop: 10,
                  marginBottom: 10,
                }}
              >
                Siparişimin üzerine yazılmasını istediğim kişi isimleri
                aşağıdaki gibidir.
              </Text>
              <Text
                style={{
                  color: "#333333",
                  fontWeight: "500",
                  alignSelf: "flex-start",
                  fontSize: 14,
                  marginTop: 5,
                }}
              >
                Samed SAĞLICAN
              </Text>
              <Text
                style={{
                  color: "#333333",
                  fontWeight: "500",
                  alignSelf: "flex-start",
                  fontSize: 14,
                  marginTop: 5,
                }}
              >
                Adnan GÜLTEN
              </Text>
              <Text
                style={{
                  color: "#333333",
                  fontWeight: "500",
                  alignSelf: "flex-start",
                  fontSize: 14,
                  marginTop: 5,
                }}
              >
                Azade KAR
              </Text>
            </View>
          </Pressable>
        </Modal>

        {/* kargo modalı */}
        {/* siparis notu modalı */}
        <Modal
          animationType="fade"
          transparent={true}
          onBackdropPress={() => setKargomodal(!kargoModal)}
          // backdropColor="rgba(0,0,0,0.5)"
          visible={kargoModal}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setKargomodal(!kargoModal);
          }}
        >
          <Pressable
            onPress={() => setKargomodal(!kargoModal)}
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "flex-end",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
            }}
          >
            <View
              style={{
                width: "100%",
                backgroundColor: "#fff",
                minHeight: "75%",
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                padding: 10,
              }}
            >
              <View
                style={{
                  borderColor: "lightgrey",
                  borderWidth: 3,
                  alignSelf: "center",
                  width: 60,
                  marginBottom: 20,
                  borderRadius: 50,
                  marginTop: 10,
                }}
              />
              <Image
                // source={{ uri: product.image }}
                source={require("../../assets/icons/hepsijet-kargo.png")}
                resizeMode="stretch"
                style={{
                  width: 85,
                  height: 70,
                  zIndex: 1,
                  alignSelf: "center",
                }}
              />
              <Image
                // source={{ uri: product.image }}
                source={require("../../assets/icons/siparisalindi.png")}
                resizeMode="stretch"
                style={{
                  width: 280,
                  height: 200,
                  zIndex: 1,
                  alignSelf: "center",
                }}
              />
              <View
                style={{
                  borderWidth: 1,
                  borderColor: "lightgrey",
                  borderRadius: 10,
                  marginTop: 10,
                }}
              >
                <View style={styles.kargoinfo}>
                  <View style={styles.leftinfo}>
                    <Text style={styles.leftinfotext}>Alıcı Adı </Text>
                    <Text style={styles.leftinfotext}>Teslimat Adresi</Text>
                    <Text style={styles.leftinfotext}>Alıcı Tel</Text>
                    <Text style={styles.leftinfotext}>Kargo Durumu</Text>
                    <Text style={styles.leftinfotext}>Teslim Alan</Text>
                  </View>
                  <View style={{ width: "70%", marginLeft: 5 }}>
                    <Text style={styles.rightinfotext}>: Samed SAĞLICAN</Text>
                    <Text style={styles.rightinfotext}>
                      : Parsana Mah.Zümrütova Sk.No:1/2 Selçuklu/KONYA
                    </Text>
                    <Text style={styles.rightinfotext}>: 5</Text>
                    <Text style={styles.rightinfotext}>: 11212 TL</Text>
                    <Text style={styles.rightinfotext}>: 122323 TL</Text>
                  </View>
                </View>
              </View>
              <View
                style={{
                  borderWidth: 1,
                  borderColor: "lightgrey",
                  borderRadius: 10,
                  marginTop: 10,
                }}
              >
                <View style={styles.kargoinfo}>
                  <View style={styles.leftinfo}>
                    <Text style={styles.leftinfotext}>Gönderici Adı </Text>
                    <Text style={styles.leftinfotext}>Gönderici Adresi</Text>
                  </View>
                  <View style={{ width: "70%", marginLeft: 5 }}>
                    <Text style={styles.rightinfotext}>: Herapor Pompa</Text>
                    <Text style={styles.rightinfotext}>
                      : Parsana Mah.Zümrütova Sk.No:1/2 Selçuklu/KONYA
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Pressable>
        </Modal>

        {/* price yeri */}
        {/* price modalı */}
        <Modal
          animationType="fade"
          transparent={true}
          onBackdropPress={() => setPriceModal(!priceModal)}
          // backdropColor="rgba(0,0,0,0.5)"
          visible={priceModal}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setPriceModal(!priceModal);
          }}
        >
          <Pressable
            onPress={() => setPriceModal(!priceModal)}
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "flex-end",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              marginBottom: 80,
              borderBottomWidth: 1,
              borderColor: "#333",
            }}
          >
            <View
              style={{
                width: "100%",
                backgroundColor: "#fff",
                minHeight: 100,
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
              }}
            >
              <View
                style={{
                  borderColor: "lightgrey",
                  borderWidth: 3,
                  alignSelf: "center",
                  width: 60,
                  marginBottom: 20,
                  borderRadius: 50,
                  marginTop: 10,
                }}
              />
              <View style={styles.priceDetailInfo}>
                <View style={styles.priceDetailInfoExtra}>
                  <Text style={styles.priceDetailInfoExtralabel}>Kargo</Text>
                  <Text style={styles.priceDetailInfoExtraprice}>+12 TL</Text>
                </View>

                <View style={styles.priceDetailInfoExtra}>
                  <Text style={styles.priceDetailInfoExtralabel}>Ürünler</Text>
                  <Text style={styles.priceDetailInfoExtraprice}>123 TL</Text>
                </View>
              </View>
              <View style={styles.kuponcontainer}>
                <Text style={styles.priceDetailInfoExtralabel}>Kupon</Text>
                <Text style={styles.kupon}>-100</Text>
              </View>
            </View>
          </Pressable>
        </Modal>

        <View style={styles.footer}>
          <View style={{ marginBottom: 10, marginLeft: 10 }}>
            <TouchableOpacity onPress={() => setPriceModal(!priceModal)}>
              <Text style={{ color: "#ff3d4e" }}>Sipariş Detayı</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.flex}
              onPress={() => setPriceModal(!priceModal)}
            >
              <Text style={styles.price}>123456 TL</Text>

              <Image
                source={
                  priceModal
                    ? require("../../assets/icons/up.png")
                    : require("../../assets/icons/down.png")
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
          </View>
        </View>
      </Modal>

      {orderContent.map((order, index) => (
        <Modal
          key={index}
          animationType="slide"
          transparent={true}
          onBackdropPress={() => setFaturabilgi(!modalFaturabilgi)}
          // backdropColor="rgba(0,0,0,0.5)"
          visible={modalFaturabilgi}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setFaturabilgi(!modalFaturabilgi);
          }}
        >
          <Pressable
            onPress={() => setFaturabilgi(!modalFaturabilgi)}
            style={styles.centeredView}
          >
            <View style={styles.ortamodalView}>
              <Pressable onPress={() => setFaturabilgi(!modalFaturabilgi)}>
                <View
                  style={{
                    borderColor: "lightgrey",
                    borderWidth: 2,
                    alignItems: "center",
                    alignSelf: "center",
                    width: 70,
                    marginBottom: 20,
                    borderRadius: 20,
                  }}
                />
              </Pressable>

              <View style={styles.ortamodaltextgroup}>
                <Text style={styles.ortamodaltextgroupleft}>Ünvan</Text>
                <Text style={styles.ortamodaltextgroupright}>
                  : {orderdetay.seller_names}
                </Text>
              </View>
              <View style={styles.ortamodaltextgroup}>
                <Text style={styles.ortamodaltextgroupleft}>Vergi No</Text>
                <Text style={styles.ortamodaltextgroupright}>
                  : {order?.orderInfo?.tax_no}
                </Text>
              </View>
              <View style={styles.ortamodaltextgroup}>
                <Text style={styles.ortamodaltextgroupleft}>Vergi Daire</Text>
                <Text style={styles.ortamodaltextgroupright}>
                  : {order?.orderInfo?.tax_office}
                </Text>
              </View>
              <View style={styles.ortamodaltextgroup}>
                <Text style={styles.ortamodaltextgroupleft}>Adres</Text>
                <Text style={styles.ortamodaltextgroupright}>
                  : {order?.orderInfo?.paymnet_addr}
                </Text>
              </View>
            </View>
          </Pressable>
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
    justifyContent: "space-between",
    padding: 10,
  },
  flex: {
    flexDirection: "row",
    alignItems: "center",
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
  btntext: {
    fontWeight: "bold",
    color: "#333333",
  },
  hızlıfiltre: {
    marginRight: 10,
  },
  body: {
    flex: 1,
    padding: 10,
  },
  cardContainer: {
    width: "100%",
    minHeight: 110,

    borderRadius: 10,
    // padding: 10,
    marginBottom: 10,

    borderWidth: 1,
    borderColor: "#B3B3B3",
    marginTop: 10,
  },
  card: {
    flexDirection: "row",
    // alignItems: "center",
    justifyContent: "space-between",
    // padding: 10,
    marginTop: 10,
  },
  firstcard: {
    flexDirection: "row",
    // alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
    marginTop: 10,
  },
  cardbodyinfo: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginTop: 5,
  },
  kargoinfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 10,
  },
  leftinfo: {
    marginRight: 5,
  },
  leftinfotext: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 8,
  },
  rightinfotext: {
    fontSize: 14,
    fontWeight: "400",
    color: "#333333",
    marginBottom: 8,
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
    justifyContent: "center",
    padding: 10,
    borderWidth: 1,
    borderColor: "lightgrey",
    backgroundColor: "#fff",
    borderRadius: 10,
    margin: 5,
    alignSelf: "center",
  },
  text: {
    color: "#333333",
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

    flex: 1,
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
    margin: 5,
  },
  newheaderbuttongradient: {
    alignSelf: "center",
    width: 80,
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
    margin: 5,
  },
  modalheader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modalbody: {
    flex: 1,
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
    justifyContent: "flex-end",
    // alignItems: "center",
    marginBottom: 80,
  },
  iptalmodalview: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  saticiyasorview: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  urundegerlendirview: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  ortamodalView: {
    // margin: 20,
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 10,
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
  iptalmodalicerikvier: {
    width: "90%",
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    marginBottom: 100,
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
    width: "100%",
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

    marginTop: 10,
    marginBottom: 10,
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
  hizlifiltrecontainer: {
    width: "25%",
    padding: 5,
    borderRightColor: "#4D4D4D",
    borderRightWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  newheadercard: {
    width: "100%",
    backgroundColor: "#e6e6e6",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
    borderRadius: 15,
    marginTop: 10,
  },
  newheaderleft: {
    borderRightWidth: 1,
    borderRightColor: "grey",
    paddingRight: 15,
    padding: 5,
    width: "25%",
  },
  newheaedrtext: {
    fontSize: 12,
    fontWeight: "700",
    color: "#333333",
  },
  newheaderright: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "75%",

    paddingLeft: 10,
  },
  newheaderrighttext: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333333",
  },
  newcard: {
    width: "100%",
    minHeight: 200,
    marginTop: 15,
    borderRadius: 15,
    borderColor: "#B3B3B3",
    borderWidth: 1,
    padding: 10,
  },
  newcardproductname: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333333",
  },
  newcardright: {
    alignItems: "center",
  },
  newcardfooter: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: -35,
    zIndex: 0,
    width: 120,
  },
  footer: {
    alignItems: "flex-start",
    padding: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
    backgroundColor: "#fff",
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
  iptaldropdown: {
    height: 45,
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
    // margin: 5,
    marginBottom: 10,
  },
});

export default SiparislerimScreen;
