import React, { useState, useRef, useEffect, useContext } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image,
  ScrollView,
  Dimensions,
  SafeAreaView,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import ProgressCom from "../../component/category/Progress";
import Progress from "../../component/category/Progress";
import Evaluate from "./Evaluate";
import ProductReview from "./ProductReview";
import { WebView } from "react-native-webview";
import { AuthContext } from "../../context/AuthContext";

const ProductContent = ({ navigation, route }) => {
  const { description, id } = route.params || {};
  // Q olanlar soru sora ait
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleQ, setModalVisibleQ] = useState(false);
  const [productInfo, setProductinfo] = useState(null);
  const { userInfo } = useContext(AuthContext);

  const handleOpenModal = () => {
    setModalVisible(true);
  };
  const handleOpenModalQ = () => {
    setModalVisibleQ(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };
  const handleCloseModalQ = () => {
    setModalVisibleQ(false);
  };
  const getProductdetail = async (id) => {
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/getProduct/${id}`,
        {
          method: "GET",
          headers: {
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
        setProductinfo(result.response);
      }
    } catch (error) {
      console.log("getProductdetail  " + error);
    }
  };
  useEffect(() => {
    getProductdetail(id);
  }, [id]);
  console.log(
    "*************************************************************************"
  );
  console.log(productInfo);
  console.log(
    "*************************************************************************"
  );
  console.log(description);

  //////////////////////////////////////////////////////taksitlendirme bölümü için
  const [installment, setInstallment] = useState([]);
  const getInstallment = async (id) => {
    // const id = 558032;
    try {
      const response = await fetch(
        // https://webv1.yapisepeti.com.tr/system/getInstallment/${id}

        `https://enigma.yapisepeti.com.tr/api/product/getInstallment/${id}`,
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
      setInstallment(result);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getInstallment(id);
  }, [id]);
  console.log(installment);
  console.log(
    "6666666666666666666666666666666666666666666666666666666666666666666666666666666666666"
  );
  console.log(id);

  const bankalarArray = Object.values(installment);
  // mapleyebilmekiçin

  // consolede tüm installments objelerinin içeriğini görmek için
  const bankalar = Object.values(installment);
  let allInstallments = [];

  bankalar.forEach((bank) => {
    const installments = bank.installments;
    allInstallments = allInstallments.concat(installments);
  });
  console.log(allInstallments); // allInstallments  döngü dışında kullanılabilir

  //////////////////////////////////////////soru cevap bölümü için
  const [ansques, setAnsques] = useState([]);
  const getAnsques = async (id) => {
    // const product_id = 1;
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/product/getQuestions/${id}`,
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
      setAnsques(result);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getAnsques(id);
  }, [id]);
  console.log("?????????????????????????????????????????????????");
  console.log(ansques);
  console.log("?????????????????????????????????????????????????");
  /////////////////////////////////////////////////////////////değerlendirme bölümü için

  const [review, setReview] = useState([]);
  const getReviews = async (id) => {
    // const product_id = 1;
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/product/reviews/${id}`,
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
      setReview(result);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getReviews(id);
  }, [id]);
  console.log(
    "-------------------------------------------------------------------------------------"
  );
  console.log(review);

  ////////değerlendirme bölümünde rate oranları için
  const count1 = review.filter((review) => review.rate == "1").length;
  console.log(count1);
  const count2 = review.filter((review) => review.rate == "2").length;
  console.log(count2);
  const count3 = review.filter((review) => review.rate == "3").length;
  console.log(count3);
  const count4 = review.filter((review) => review.rate == "4").length;
  console.log(count4);
  const count5 = review.filter((review) => review.rate == "5").length;
  console.log(count5);
////////////////////////webview 
const htmlContent = description
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&amp;/g, '&')
  .replace(/&quot;/g, '"')
  .replace(/&nbsp;/g, ' ');
const injectedJavaScript = `
    setTimeout(function() {
      let codeElements = document.getElementsByTagName('code');
      for (let i = 0; i < codeElements.length; i++) {
        codeElements[i].style.display = 'none';
      }
    }, 100);
  `;
  const PAGE_LAYOUTS = [
    {
      title: "Ürün Açıklaması",
      content: (
        <WebView
          style={{ flex: 1 }}
          originWhitelist={["*"]}
          injectedJavaScript={injectedJavaScript}
          //  source={{ html: `${description}` }}
          source={{
            html: `
        <html>
          <head>
            <style>
              body {
                font-size: 30px;
              }
            </style>
          </head>
          <body>${htmlContent}</body>
        </html>
      `,
          }}
        />
      ),
    },

    {
      title: "Taksit",
      content: (
        <ScrollView style={{ height: 2000 }}>
          <View>
            {bankalarArray &&
              bankalarArray.map((install, index) => (
                <View key={index} style={styles.container}>
                  {/* Banka logosu */}
                  <Image
                    source={{ uri: install.logo }}
                    style={{
                      resizeMode: "contain",
                      width: 300,
                      height: 50,
                      alignSelf: "center",
                    }}
                  />

                  <View>
                    <View style={styles.pay_container}>
                      <Text style={styles.pay_text1}></Text>
                      <Text style={styles.pay_text1}>Taksit Tutarı</Text>
                      <Text style={styles.pay_text1}>Toplam Tutar</Text>
                    </View>

                    {/* Taksit verilerini mapleme */}
                    {install.installments.map((taksit, index) => (
                      <View
                        key={index}
                        style={
                          index % 2 === 0
                            ? styles.pay_container2
                            : styles.pay_container3
                        }
                      >
                        <Text style={styles.pay_text2}>
                          {taksit.installment}
                        </Text>
                        <Text style={styles.pay_text2}>{taksit.price}</Text>
                        <Text style={styles.pay_text2}>
                          {taksit.total_price}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
          </View>
        </ScrollView>
      ),
    },
    {
      title: "Ürün Soruları",
      content: (
        <ScrollView>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottomWidth: 2,
              borderBottomColor: "lightgrey",
              paddingBottom: 5,
            }}
          >
            <Text style={styles.product_question_text}>
              Ürüne Toplam ({ansques.length}) Soru Soruldu
            </Text>
            <TouchableOpacity
              style={styles.question_buton_container}
              onPress={handleOpenModalQ}
            >
              <View style={styles.border}>
                <Image
                  source={require("../../assets/icons/saticiyaSor.png")}
                  resizeMode="contain"
                  style={styles.question_Icon}
                />
                <Text style={styles.product_question_buton}>Satıcıya Sor?</Text>
              </View>
            </TouchableOpacity>
            <Modal
              animationType="slide"
              transparent={true}
              visible={modalVisibleQ}
              onRequestClose={() => {
                setModalVisibleQ(false);
              }}
            >
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "rgba(0, 0, 0, 0.5)",
                }}
              >
                <ProductReview
                  setModalVisibleQ={setModalVisibleQ}
                  p_id={productInfo?.product_id}
                  name={productInfo?.name}
                  image={productInfo?.image}
                  rate={productInfo?.rate}
                  price={productInfo?.price}
                  seller_id={productInfo?.seller_id}
                />
              </View>
            </Modal>
          </View>
          {ansques &&
            ansques.map((item, index) => (
              <View key={index} style={{ marginVertical: 10 }}>
                {item.isanswer == 0 ? (
                  <View style={{ marginVertical: 5 }}>
                    <Text
                      style={{
                        marginLeft: 10,
                        color: "#4d4d4d",
                        fontSize: 16,
                        fontWeight: "700",
                      }}
                    >
                      {item.customer}
                    </Text>
                    <Text
                      style={{
                        marginLeft: 10,
                        color: "#4d4d4d",
                        fontSize: 16,
                        fontWeight: "700",
                      }}
                    >
                      {item.message}
                    </Text>
                  </View>
                ) : null}

                {item.isanswer == 1 ? (
                  <View style={{ marginVertical: 5 }}>
                    <Text
                      style={{
                        marginLeft: 10,
                        color: "#006a80",
                        fontSize: 16,
                        fontWeight: "500",
                      }}
                    >
                      Satıcı
                    </Text>
                    <Text
                      style={{
                        paddingLeft: 10,
                        color: "#4d4d4d",
                        fontSize: 14,
                        backgroundColor: "#e6e6e6",
                        borderRadius: 5,
                        padding: 10,
                      }}
                    >
                      {item.message}
                    </Text>
                  </View>
                ) : null}
              </View>
            ))}
        </ScrollView>
      ),
    },
    {
      title: "Değerlendirme",
      content: (
        <View style={{ flex: 1 }}>
          <Text
            style={{
              marginVertical: 15,
              marginHorizontal: 10,
              color: "#4d4d4d",
              fontWeight: "700",
            }}
          >
            {productInfo?.name}
          </Text>
          <View
            style={{ flexDirection: "row", marginLeft: 3, marginRight: 10 }}
          >
            <Image
              source={{ uri: productInfo?.image }}
              resizeMode="contain"
              style={{
                height: 90,
                width: 90,
                margin: 10,
                marginBottom: 10,
                borderRadius: 5,
                // flex:1,
                borderWidth: 1,
                borderColor: "lightgrey",
              }}
            />
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                marginHorizontal: 5,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "700", color: "black" }}>
                {productInfo?.rate}
              </Text>
              <View style={{ flexDirection: "row" }}>
                <Image
                  source={require("../../assets/icons/star.png")}
                  resizeMode="stretch"
                  style={[
                    styles.starIcon,
                    {
                      tintColor:
                        productInfo?.rate >= 1 ? "#ffd700" : "darkgrey",
                    },
                  ]}
                />
                <Image
                  source={require("../../assets/icons/star.png")}
                  resizeMode="stretch"
                  style={[
                    styles.starIcon,
                    {
                      tintColor:
                        productInfo?.rate >= 2 ? "#ffd700" : "darkgrey",
                    },
                  ]}
                />
                <Image
                  source={require("../../assets/icons/star.png")}
                  resizeMode="stretch"
                  style={[
                    styles.starIcon,
                    {
                      tintColor:
                        productInfo?.rate >= 3 ? "#ffd700" : "darkgrey",
                    },
                  ]}
                />
                <Image
                  source={require("../../assets/icons/star.png")}
                  resizeMode="stretch"
                  style={[
                    styles.starIcon,
                    {
                      tintColor:
                        productInfo?.rate >= 4 ? "#ffd700" : "darkgrey",
                    },
                  ]}
                />
                <Image
                  source={require("../../assets/icons/star.png")}
                  resizeMode="stretch"
                  style={[
                    styles.starIcon,
                    {
                      tintColor:
                        productInfo?.rate >= 5 ? "#ffd700" : "darkgrey",
                    },
                  ]}
                />
              </View>
            </View>
            <ProgressCom
              count1={count1}
              count2={count2}
              count3={count3}
              count4={count4}
              count5={count5}
            />
          </View>
          <View
            style={{
              paddingBottom: 20,
              borderBottomWidth: 2,
              borderBottomColor: "lightgrey",
            }}
          >
            {/* buraya değerlendirme modali gelecek */}
            <TouchableOpacity
              style={styles.question_buton}
              onPress={handleOpenModal}
            >
              {/* <Image /> */}
              <Text style={styles.question_text}>Değerlendir</Text>
            </TouchableOpacity>
            <Modal
              animationType="slide"
              transparent={true}
              visible={modalVisible}
              onRequestClose={() => {
                setModalVisible(false);
              }}
            >
              <TouchableOpacity
                activeOpacity={1}
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "rgba(0, 0, 0, 0.5)",
                }}
                onPressOut={() => {
                  setModalVisible(false);
                }}
              >
                <Evaluate
                  userInfo={userInfo}
                  setModalVisible2={setModalVisible}
                  productInfo={productInfo}
                />
              </TouchableOpacity>
            </Modal>

            {/* <Modal
              animationType="slide"
              transparent={true}
              visible={modalVisible}
              onRequestClose={() => {
                setModalVisible(false);
              }}
            >
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "rgba(0, 0, 0, 0.5)",
                }}
              >
                
                <Evaluate
                  userInfo={userInfo}
                  setModalVisible2={setModalVisible}
                  productInfo={productInfo}
                />
              </View>
            </Modal> */}
          </View>
          <ScrollView>
            {review &&
              review.map((item) => (
                <View style={{ marginVertical: 5 }} key={item.review_id}>
                  <Text
                    style={{
                      marginLeft: 10,
                      color: "#4d4d4d",
                      fontSize: 16,
                      fontWeight: "800",
                      marginTop: 5,
                    }}
                  >
                    {item.customer}
                  </Text>

                  <View style={{ flexDirection: "row", marginLeft: 10 }}>
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[
                        styles.starIcon,
                        { tintColor: item.rate >= 1 ? "#ffd700" : "darkgrey" },
                      ]}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[
                        styles.starIcon,
                        { tintColor: item.rate >= 2 ? "#ffd700" : "darkgrey" },
                      ]}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[
                        styles.starIcon,
                        { tintColor: item.rate >= 3 ? "#ffd700" : "darkgrey" },
                      ]}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[
                        styles.starIcon,
                        { tintColor: item.rate >= 4 ? "#ffd700" : "darkgrey" },
                      ]}
                    />
                    <Image
                      source={require("../../assets/icons/star.png")}
                      resizeMode="stretch"
                      style={[
                        styles.starIcon,
                        { tintColor: item.rate >= 5 ? "#ffd700" : "darkgrey" },
                      ]}
                    />
                    <Text
                      style={{
                        alignSelf: "center",
                        fontSize: 16,
                        color: "#4d4d4d",
                        fontWeight: "700",
                        marginLeft: 5,
                      }}
                    >
                      ({item.rate})
                    </Text>
                  </View>

                  <Text
                    style={{
                      marginLeft: 10,
                      color: "#4d4d4d",
                    }}
                  >
                    {item.review}
                  </Text>
                </View>
              ))}
          </ScrollView>
        </View>
      ),
    },
    {
      title: "Fiyat Geçmişi",
      content: (
        <View>
          <View style={styles.productcard}>
            <Image
              source={require("../../assets/image/home/superfiyat2.jpeg")}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <View style={{ marginRight: 10, flex: 3 }}>
              <Text style={styles.productname}>
                BOSCH GSH 501 DARBELİ KIRICI 1100W 160Rpm 40Db
              </Text>

              <Text style={styles.price}>425.40 TL</Text>
            </View>
          </View>

          <View style={styles.pay_container}>
            <Text style={styles.pay_text1}>Tarih</Text>
            <Text style={styles.pay_text1}>Açıklama</Text>
            <Text style={styles.pay_text1}>Fiyatı</Text>
            <Text style={styles.pay_text11}>%</Text>
          </View>
          <View style={styles.pay_container2}>
            <Text style={styles.pay_text2}>21/02/2023</Text>
            <Text style={styles.pay_text2}>Güncelleme</Text>
            <Text style={styles.pay_text2}>10.900,00 TL</Text>
            <View
              style={{
                flexDirection: "row",
                flex: 1,
                borderWidth: 1,
                borderColor: "white",
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: 10,
              }}
            >
              <Text style={styles.pay_text22}>%10</Text>
              <View
                style={{
                  justifyContent: "center",
                  paddingTop: 5,
                }}
              >
                <Image
                  source={require("../../assets/icons/bottomarrow.png")}
                  resizeMode="stretch"
                  style={styles.bottomarrow}
                />
              </View>
            </View>
          </View>

          <View style={styles.pay_container3}>
            <Text style={styles.pay_text2}>21/02/2023</Text>
            <Text style={styles.pay_text2}>Güncelleme</Text>
            <Text style={styles.pay_text2}>11.300,00 TL</Text>
            <View
              style={{
                flexDirection: "row",
                flex: 1,
                borderWidth: 1,
                borderColor: "white",
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: 10,
              }}
            >
              <Text style={styles.pay_text22}>%20</Text>
              <View
                style={{
                  justifyContent: "center",
                  paddingTop: 5,
                }}
              >
                <Image
                  source={require("../../assets/icons/bottomarrow.png")}
                  resizeMode="stretch"
                  style={styles.bottomarrow}
                />
              </View>
            </View>
          </View>
          <View style={styles.pay_container2}>
            <Text style={styles.pay_text2}>21/02/2023</Text>
            <Text style={styles.pay_text2}>Güncelleme</Text>
            <Text style={styles.pay_text2}>10.900,00 TL</Text>
            <View
              style={{
                flexDirection: "row",
                flex: 1,
                borderWidth: 1,
                borderColor: "white",
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: 10,
              }}
            >
              <Text style={styles.pay_text22}>%10</Text>
              <View
                style={{
                  justifyContent: "center",
                  paddingTop: 5,
                }}
              >
                <Image
                  source={require("../../assets/icons/bottomarrow.png")}
                  resizeMode="stretch"
                  style={styles.bottomarrow}
                />
              </View>
            </View>
          </View>
          <View style={styles.pay_container3}>
            <Text style={styles.pay_text2}>21/02/2023</Text>
            <Text style={styles.pay_text2}>Güncelleme</Text>
            <Text style={styles.pay_text2}>10.900,00 TL</Text>
            <View
              style={{
                flexDirection: "row",
                flex: 1,
                borderWidth: 1,
                borderColor: "white",
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: 10,
              }}
            >
              <Text style={styles.pay_text22}>%10</Text>
              <View
                style={{
                  justifyContent: "center",
                  paddingTop: 5,
                }}
              >
                <Image
                  source={require("../../assets/icons/bottomarrow.png")}
                  resizeMode="stretch"
                  style={styles.bottomarrow}
                />
              </View>
            </View>
          </View>
          <View style={styles.pay_container2}>
            <Text style={styles.pay_text2}>21/02/2023</Text>
            <Text style={styles.pay_text2}>Güncelleme</Text>
            <Text style={styles.pay_text2}>10.900,00 TL</Text>
            <View
              style={{
                flexDirection: "row",
                flex: 1,
                borderWidth: 1,
                borderColor: "white",
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: 10,
              }}
            >
              <Text style={styles.pay_text22}>%10</Text>
              <View
                style={{
                  justifyContent: "center",
                  paddingTop: 5,
                }}
              >
                <Image
                  source={require("../../assets/icons/bottomarrow.png")}
                  resizeMode="stretch"
                  style={styles.bottomarrow}
                />
              </View>
            </View>
          </View>
          <View style={styles.pay_container3}>
            <Text style={styles.pay_text2}>21/02/2023</Text>
            <Text style={styles.pay_text2}>İlk Eleme</Text>
            <Text style={styles.pay_text2}>5.500,00 TL</Text>
            <View
              style={{
                flexDirection: "row",
                flex: 1,
                borderWidth: 1,
                borderColor: "white",
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: 10,
              }}
            >
              <Text style={styles.pay_text22}></Text>
              <View
                style={{
                  justifyContent: "center",
                  paddingTop: 5,
                }}
              >
                {/* <Image
                source={require('../../assets/icons/bottomarrow.png')}
                resizeMode="stretch"
                style={styles.bottomarrow}
              /> */}
              </View>
            </View>
          </View>
        </View>
      ),
    },

    {
      title: "İptal ve İade Koşulları",
      content: (
        <View style={{ marginVertical: 10, marginLeft: 10, marginRight: 25 }}>
          <Text style={{ marginLeft: 22, color: "black", fontWeight: "700" }}>
            İade işlemlerinizi aşağıdakişekilde yapabilirsiniz:
          </Text>
          <View style={{ flexDirection: "row" }}>
            <Image
              source={require("../../assets/icons/nokta.webp")}
              resizeMode="contain"
              style={{
                width: 8,
                height: 8,
                tintColor: "grey",
                marginVertical: 10,
                marginHorizontal: 5,
              }}
            />
            <Text style={{ marginHorizontal: 5, color: "black" }}>
              Ürünün adresinize teslim tarihinden itibaren 14 gün içinde
              <Text style={{ color: "#ff6000" }}>"Siparişlerim"</Text>
              sayfasından ilgili siparişinizin detay sayfasında ürün satırında
              yer alan "Ürün iade" butonunu kullanarak iade başvurusunda
              bulunarak iade sürecinizi başlatabilirsiniz.
            </Text>
          </View>
          <View style={{ flexDirection: "row" }}>
            <Image
              source={require("../../assets/icons/nokta.webp")}
              resizeMode="contain"
              style={{
                width: 8,
                height: 8,
                tintColor: "grey",
                marginVertical: 10,
                marginHorizontal: 5,
              }}
            />
            <Text style={{ marginHorizontal: 5, color: "black" }}>
              İade ürünü kargoya teslim ettikten sonra
              <Text style={{ color: "#ff6000" }}>"Hesabım"</Text>
              sayfasında bulunan{" "}
              <Text style={{ color: "#ff6000" }}>"İadelerim"</Text> sayfasından
              iade onay durumunuzu ve geri ödeme durumunuzu takip edebilirsiniz.{" "}
            </Text>
          </View>
          <View style={{ flexDirection: "row" }}>
            <Image
              source={require("../../assets/icons/nokta.webp")}
              resizeMode="contain"
              style={{
                width: 8,
                height: 8,
                tintColor: "grey",
                marginVertical: 10,
                marginHorizontal: 5,
              }}
            />
            <Text style={{ marginHorizontal: 5, color: "black" }}>
              İade ürün, satıcı mağazaya ulaştığında iade işleminiz onaylanır ve
              ücret iade süreciniz başlar.{" "}
            </Text>
          </View>
          <View style={{ flexDirection: "row" }}>
            <Image
              source={require("../../assets/icons/nokta.webp")}
              resizeMode="contain"
              style={{
                width: 8,
                height: 8,
                tintColor: "grey",
                marginVertical: 10,
                marginHorizontal: 5,
              }}
            />
            <Text style={{ marginHorizontal: 5, color: "black" }}>
              Daha detaylı bilgi için Yardım sayfasını ziyaret edebilirsiniz.{" "}
            </Text>
          </View>
          <Text style={{ marginLeft: 22, color: "black", fontWeight: "700" }}>
            Bedel İadesi:
          </Text>
          <View style={{ flexDirection: "row" }}>
            <Image
              source={require("../../assets/icons/nokta.webp")}
              resizeMode="contain"
              style={{
                width: 8,
                height: 8,
                tintColor: "grey",
                marginVertical: 10,
                marginHorizontal: 5,
              }}
            />
            <Text style={{ marginHorizontal: 5, color: "black" }}>
              İade işlemi sonuçlandıktan sonra bedel ödemesi kredi kartınıza
              /banka hesabınıza 24 saat içinde yapılmaktadır.{" "}
            </Text>
          </View>
          <View style={{ flexDirection: "row" }}>
            <Image
              source={require("../../assets/icons/nokta.webp")}
              resizeMode="contain"
              style={{
                width: 8,
                height: 8,
                tintColor: "grey",
                marginVertical: 10,
                marginHorizontal: 5,
              }}
            />
            <Text style={{ marginHorizontal: 5, color: "black" }}>
              Ödeme işlemlerinin hesabınıza yansıma süresi bankanıza göre
              değişkenlik gösterebilir.{" "}
            </Text>
          </View>
          <View style={{ flexDirection: "row" }}>
            <Image
              source={require("../../assets/icons/nokta.webp")}
              resizeMode="contain"
              style={{
                width: 8,
                height: 8,
                tintColor: "grey",
                marginVertical: 10,
                marginHorizontal: 5,
              }}
            />
            <Text style={{ marginHorizontal: 5, color: "black" }}>
              Hediye Çeki veya Kupon tutarı tutarı tekrar kullanıma açılarak
              kartınızdan çekimi yapılan tutar hesabınıza veya kartınıza iade
              edilecektir.{" "}
            </Text>
          </View>
          <View style={{ flexDirection: "row" }}>
            <Image
              source={require("../../assets/icons/nokta.webp")}
              resizeMode="contain"
              style={{
                width: 8,
                height: 8,
                tintColor: "grey",
                marginVertical: 10,
                marginHorizontal: 5,
              }}
            />
            <Text style={{ marginHorizontal: 5, color: "black" }}>
              Ürün iptal/iadeniz gerçekleştiği durumda, ürün tutarınız YAPI
              SEPETİ tarafından tanımladığınız hesabınıza geri ödenir.{" "}
            </Text>
          </View>
        </View>
      ),
    },
  ];

  const [activePageIndex, setActivePageIndex] = useState(0);

  const pageWidth = Dimensions.get("window").width;

  const handlePageChange = (pageNumber) => {
    setActivePageIndex(pageNumber);
    this.scrollView.scrollTo({
      x: pageWidth * pageNumber,
      y: 0,
      animated: true,
    });
  };

  const handleScroll = (event) => {
    const pageNumber = Math.round(
      event.nativeEvent.contentOffset.x / pageWidth
    );
    setActivePageIndex(pageNumber);
  };

  useEffect(() => {
    const { layoutIndex } = route.params || {};
    setActivePageIndex(layoutIndex || 0);
    handlePageChange(layoutIndex || 0);
  }, [route.params]);

  const renderContent = (layout, index) => {
    if (index === activePageIndex) {
      return layout.content;
    }
  };
  return (
    <SafeAreaView style={{ backgroundColor: "white", flex: 1 }}>
      {/* Sayfa düzeni */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View
          style={{
            flexDirection: "row",
            height: 50,
            backgroundColor: "white",
            borderWidth: 2,
            borderColor: "lightgrey",
            borderRadius: 5,
          }}
        >
          {PAGE_LAYOUTS.map((layout, index) => (
            <TouchableOpacity
              key={index}
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                marginHorizontal: 10,
              }}
              onPress={() => handlePageChange(index)}
            >
              <Text
                style={{ color: activePageIndex === index ? "orange" : "gray" }}
              >
                {layout.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Sayfa içeriği */}
      <ScrollView
        ref={(scrollView) => {
          this.scrollView = scrollView;
        }}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {PAGE_LAYOUTS.map((layout, index) => (
          <View key={index} style={{ width: pageWidth }}>
            {layout.content}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  pay_container: {
    flexDirection: "row",
    // backgroundColor: '#e6e6e6',
    // backgroundColor:"lightgrey",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 1,
  },
  pay_container3: {
    flexDirection: "row",
    backgroundColor: "#e6e6e6",
    // backgroundColor:"lightgrey",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 1,
  },
  pay_container2: {
    flexDirection: "row",
    // backgroundColor:"#e6e6e6",
    backgroundColor: "lightgrey",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 1,
  },
  pay_text1: {
    flex: 2,
    // color:"#5b5b5b",
    fontWeight: "700",
    paddingVertical: 10,
    textAlign: "center",
  },
  pay_text11: {
    flex: 1,
    // color: '#4d4d4d',
    fontWeight: "700",
    paddingVertical: 10,
    textAlign: "center",
    paddingHorizontal: 10,
  },
  pay_text3: {
    flex: 2,
    color: "#4d4d4d",
    paddingVertical: 10,
    textAlign: "center",
    borderWidth: 1,
    borderColor: "white",
  },
  pay_text33: {
    flex: 1,
    color: "#4d4d4d",
    paddingVertical: 10,
    textAlign: "center",
    borderWidth: 1,
    borderColor: "white",
  },
  pay_text2: {
    flex: 2,
    color: "#4d4d4d",
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "white",
    textAlign: "center",
  },
  bottomarrow: {
    width: 8,
    height: 8,
    tintColor: "#008000",
  },
  pay_text22: {
    // flex: 1,
    color: "#4d4d4d",
    paddingVertical: 10,
    // borderWidth: 1,
    // borderColor: 'white',
    textAlign: "center",
  },
  question_buton_container: {
    padding: 5,
    flexDirection: "row",
    paddingBottom: 15,
  },
  border: {
    borderWidth: 1,
    borderColor: "#ff6000",
    borderRadius: 5,
    flexDirection: "row",
    padding: 5,
  },
  product_question_buton: {
    color: "#ff6000",
    fontWeight: "500",
    marginHorizontal: 2,
  },
  product_question_text: {
    marginLeft: 10,
    width: "40%",
    fontWeight: "700",
  },
  starIcon: {
    tintColor: "darkgrey",
    width: 20,
    height: 20,
    marginRight: 1,
    marginVertical: 5,
  },
  question_buton: {
    alignSelf: "flex-end",
    padding: 8,
    width: "30%",
    marginHorizontal: 10,
    borderRadius: 5,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#ff6000",
  },
  question_text: {
    color: "#ff6000",
    fontWeight: "700",
  },
  productcard: {
    flexDirection: "row",
    // width: '95%',
    alignItems: "center",
    justifyContent: "center",

    // position: 'relative',
    marginBottom: 10,
  },
  productImage: {
    height: 80,
    width: "90%",
    marginRight: 10,
    marginTop: 10,
    marginBottom: 10,
    flex: 1,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "lightgrey",
  },
  price: {
    color: "#5b5b5b",
    fontWeight: "700",
    marginLeft: 5,
    marginTop: 5,
  },
  productname: {
    marginLeft: 5,
    color: "#5b5b5b",
    fontWeight: "700",
    fontSize: 13,
  },
  star: {
    flexDirection: "row",
    marginLeft: 10,
  },
  starIcon1: {
    tintColor: "darkgrey",
    width: 15,
    height: 15,
    marginRight: 5,
  },
});
export default ProductContent;
