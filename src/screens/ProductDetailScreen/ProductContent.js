import React, { useState, useRef, useEffect } from "react";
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

const ProductContent = ({ navigation, route }) => {
  const { description } = route.params || {};
  // Q olanlar soru sora ait
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleQ, setModalVisibleQ] = useState(false);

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

  const PAGE_LAYOUTS = [
    {
      title: "Ürün Açıklaması",
      content: (
        <WebView
          style={{ flex: 1 }}
          originWhitelist={["*"]}
          source={{ html: `${description}` }}
        />
        // <View style={{ flex: 1 }}>
        //   <Text style={{ marginVertical: 20, fontWeight: "700", fontSize: 16 }}>
        //     Overguard Gl 110 s2 iş botu için ürün özellikleri
        //   </Text>
        //   <View style={{ flexDirection: "row" }}>
        //     <Text
        //       style={{
        //         flex: 1,
        //         borderWidth: 1,
        //         paddingHorizontal: 5,
        //         borderColor: "#e6e6e6",
        //         fontWeight: "600",
        //         color: "black",
        //         fontSize: 16,
        //       }}
        //     >
        //       marka
        //     </Text>
        //     <Text
        //       style={{
        //         flex: 3,
        //         borderWidth: 1,
        //         paddingHorizontal: 5,
        //         borderColor: "#e6e6e6",
        //         color: "black",
        //       }}
        //     >
        //       Visam
        //     </Text>
        //   </View>
        //   <View style={{ flexDirection: "row" }}>
        //     <Text
        //       style={{
        //         flex: 1,
        //         borderWidth: 1,
        //         paddingHorizontal: 5,
        //         borderColor: "#e6e6e6",
        //         fontWeight: "600",
        //         color: "black",
        //         fontSize: 16,
        //       }}
        //     >
        //       stok sayısı
        //     </Text>
        //     <Text
        //       style={{
        //         flex: 3,
        //         borderWidth: 1,
        //         paddingHorizontal: 5,
        //         borderColor: "#e6e6e6",
        //         color: "black",
        //       }}
        //     >
        //       20+
        //     </Text>
        //   </View>
        //   <View style={{ flexDirection: "row" }}>
        //     <Text
        //       style={{
        //         flex: 1,
        //         borderWidth: 1,
        //         paddingHorizontal: 5,
        //         borderColor: "#e6e6e6",
        //         fontWeight: "600",
        //         color: "black",
        //         fontSize: 16,
        //       }}
        //     >
        //       renk
        //     </Text>
        //     <Text
        //       style={{
        //         flex: 3,
        //         borderWidth: 1,
        //         paddingHorizontal: 5,
        //         borderColor: "#e6e6e6",
        //         color: "black",
        //       }}
        //     >
        //       Beyaz
        //     </Text>
        //   </View>
        //   <View style={{ flexDirection: "row" }}>
        //     <Text
        //       style={{
        //         flex: 1,
        //         borderWidth: 1,
        //         paddingHorizontal: 5,
        //         borderColor: "#e6e6e6",
        //         fontWeight: "600",
        //         color: "black",
        //         fontSize: 16,
        //       }}
        //     >
        //       ebat
        //     </Text>
        //     <Text
        //       style={{
        //         flex: 3,
        //         borderWidth: 1,
        //         paddingHorizontal: 5,
        //         borderColor: "#e6e6e6",
        //         color: "black",
        //       }}
        //     >
        //       120x180
        //     </Text>
        //   </View>
        //   <View
        //     style={{
        //       justifyContent: "center",
        //       alignItems: "center",
        //       margin: 20,
        //     }}
        //   >
        //     <Text style={{ marginBottom: 5, color: "#4d4d4d" }}>
        //       Overguard GL 110 İş Botu
        //     </Text>
        //     <Text style={{ marginBottom: 5, color: "#4d4d4d" }}>
        //       EN 20345:2013 S2
        //     </Text>
        //     <Text style={{ marginBottom: 5, color: "#4d4d4d" }}>
        //       1,80 - 2,00 mm Baskılı Deri ( su & yağ dayanımı)
        //     </Text>
        //     <Text style={{ marginBottom: 5, color: "#4d4d4d" }}>
        //       Çelik Burun Koruyucu
        //     </Text>
        //     <Text style={{ marginBottom: 5, color: "#4d4d4d" }}>
        //       Pu Enjeksiyon Taban
        //     </Text>
        //     <Text style={{ marginBottom: 5, color: "#4d4d4d" }}>
        //       Antistatik
        //     </Text>
        //     <Text style={{ marginBottom: 5, color: "#5b5b5b" }}>
        //       Antibakteriyel
        //     </Text>
        //     <Text style={{ marginBottom: 5, color: "#5b5b5b" }}>
        //       Şok Emici Topuk Bölgesi
        //     </Text>
        //     <Text style={{ marginBottom: 5, color: "#5b5b5b" }}>
        //       Kaymaya Dayanıklı Taban
        //     </Text>
        //   </View>
        // </View>
      ),
    },
    {
      title: "Taksit",
      content: (
        <ScrollView style={{ height: 2000 }}>
          <Text style={{ textAlign: "center", margin: 10 }}>Banka Logo</Text>
          <View>
            <View style={styles.pay_container}>
              <Text style={styles.pay_text1}></Text>
              <Text style={styles.pay_text1}>Taksit Tutarı</Text>
              <Text style={styles.pay_text1}>Toplam Tutar</Text>
            </View>
            <View style={styles.pay_container2}>
              <Text style={styles.pay_text2}>Peşin</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container3}>
              <Text style={styles.pay_text3}>2</Text>
              <Text style={styles.pay_text3}>5.450,00 TL</Text>
              <Text style={styles.pay_text3}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container2}>
              <Text style={styles.pay_text2}>3</Text>
              <Text style={styles.pay_text2}>3.633,33 TL</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container3}>
              <Text style={styles.pay_text3}>2+2</Text>
              <Text style={styles.pay_text3}>2.725,00 TL</Text>
              <Text style={styles.pay_text3}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container2}>
              <Text style={styles.pay_text2}>3+2</Text>
              <Text style={styles.pay_text2}>2.180,00 TL</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
            </View>
          </View>
          <Text style={{ textAlign: "center", margin: 10 }}>Banka Logo</Text>
          <View>
            <View style={styles.pay_container}>
              <Text style={styles.pay_text1}></Text>
              <Text style={styles.pay_text1}>Taksit Tutarı</Text>
              <Text style={styles.pay_text1}>Toplam Tutar</Text>
            </View>
            <View style={styles.pay_container2}>
              <Text style={styles.pay_text2}>Peşin</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container3}>
              <Text style={styles.pay_text3}>2</Text>
              <Text style={styles.pay_text3}>5.450,00 TL</Text>
              <Text style={styles.pay_text3}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container2}>
              <Text style={styles.pay_text2}>3</Text>
              <Text style={styles.pay_text2}>3.633,33 TL</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container3}>
              <Text style={styles.pay_text3}>2+2</Text>
              <Text style={styles.pay_text3}>2.725,00 TL</Text>
              <Text style={styles.pay_text3}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container2}>
              <Text style={styles.pay_text2}>3+2</Text>
              <Text style={styles.pay_text2}>2.180,00 TL</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
            </View>
          </View>
          <Text style={{ textAlign: "center", margin: 10 }}>Banka Logo</Text>
          <View>
            <View style={styles.pay_container}>
              <Text style={styles.pay_text1}></Text>
              <Text style={styles.pay_text1}>Taksit Tutarı</Text>
              <Text style={styles.pay_text1}>Toplam Tutar</Text>
            </View>
            <View style={styles.pay_container2}>
              <Text style={styles.pay_text2}>Peşin</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container3}>
              <Text style={styles.pay_text3}>2</Text>
              <Text style={styles.pay_text3}>5.450,00 TL</Text>
              <Text style={styles.pay_text3}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container2}>
              <Text style={styles.pay_text2}>3</Text>
              <Text style={styles.pay_text2}>3.633,33 TL</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container3}>
              <Text style={styles.pay_text3}>2+2</Text>
              <Text style={styles.pay_text3}>2.725,00 TL</Text>
              <Text style={styles.pay_text3}>10.900,00 TL</Text>
            </View>
            <View style={styles.pay_container2}>
              <Text style={styles.pay_text2}>3+2</Text>
              <Text style={styles.pay_text2}>2.180,00 TL</Text>
              <Text style={styles.pay_text2}>10.900,00 TL</Text>
            </View>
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
              Ürüne Toplam (47) Soru Soruldu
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
                <ProductReview setModalVisibleQ={setModalVisibleQ} />
              </View>
            </Modal>
          </View>
          <View style={{ marginVertical: 10 }}>
            <View style={{ marginVertical: 5 }}>
              <Text
                style={{
                  marginLeft: 10,
                  color: "#4d4d4d",
                  fontSize: 16,
                  fontWeight: "700",
                }}
              >
                C**** Y****
              </Text>
              <Text
                style={{
                  marginLeft: 10,
                  color: "#4d4d4d",
                  fontSize: 16,
                  fontWeight: "700",
                }}
              >
                Bu ürün kaç günde kargoya verilir?
              </Text>
            </View>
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
                Bu ürün en geç 3 iş günü olan Cumartesi günü akşam 15:00 de
                kargoya verilecektir.
              </Text>
            </View>
          </View>
          <View style={{ marginVertical: 10 }}>
            <View style={{ marginVertical: 5 }}>
              <Text
                style={{
                  marginLeft: 10,
                  color: "#4d4d4d",
                  fontSize: 16,
                  fontWeight: "700",
                }}
              >
                C**** Y****
              </Text>
              <Text
                style={{
                  marginLeft: 10,
                  color: "#4d4d4d",
                  fontSize: 16,
                  fontWeight: "700",
                }}
              >
                Bu ürün kaç günde kargoya verilir?
              </Text>
            </View>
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
                Bu ürün en geç 3 iş günü olan Cumartesi günü akşam 15:00 de
                kargoya verilecektir.
              </Text>
            </View>
          </View>
        </ScrollView>
      ),
    },
    {
      title: "Değerlendirme",
      content: (
        <View>
          <Text
            style={{
              marginVertical: 15,
              marginHorizontal: 10,
              color: "#4d4d4d",
              fontWeight: "700",
            }}
          >
            Bosch GSH 501 DARBELİ KIRICI 110 W 160RPM 40db
          </Text>
          <View style={{ flexDirection: "row" }}>
            <Image
              source={require("../../assets/image/home/superfiyat2.jpeg")}
              resizeMode="contain"
              style={{
                backgroundColor: "red",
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
                4,5
              </Text>
              <View style={{ flexDirection: "row" }}>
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
                <Image
                  source={require("../../assets/icons/star.png")}
                  resizeMode="stretch"
                  style={styles.starIcon}
                />
              </View>
            </View>
            <ProgressCom />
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
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "rgba(0, 0, 0, 0.5)",
                }}
              >
                <Evaluate setModalVisible2={setModalVisible} />
              </View>
            </Modal>
          </View>
          <View style={{ marginVertical: 5 }}>
            <Text
              style={{
                marginLeft: 10,
                color: "#4d4d4d",
                fontSize: 16,
                fontWeight: "800",
                marginTop: 5,
              }}
            >
              C**** Y****
            </Text>

            <View style={{ flexDirection: "row", marginLeft: 10 }}>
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
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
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
                (0)
              </Text>
            </View>

            <Text
              style={{
                marginLeft: 10,
                color: "#4d4d4d",
              }}
            >
              Ürün çok kaliteli ve kullanışlı bir ürün ayrıca satıcı aynı gün
              kargoya verdi çok memnunum.
            </Text>
          </View>
          <View style={{ marginVertical: 5 }}>
            <Text
              style={{
                marginLeft: 10,
                color: "#4d4d4d",
                fontSize: 16,
                fontWeight: "800",
                marginTop: 5,
              }}
            >
              C**** Y****
            </Text>

            <View style={{ flexDirection: "row", marginLeft: 10 }}>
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
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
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
                (0)
              </Text>
            </View>

            <Text
              style={{
                marginLeft: 10,
                color: "#4d4d4d",
              }}
            >
              Ürün çok kaliteli ve kullanışlı bir ürün ayrıca satıcı aynı gün
              kargoya verdi çok memnunum.
            </Text>
          </View>
          <View style={{ marginVertical: 5 }}>
            <Text
              style={{
                marginLeft: 10,
                color: "#4d4d4d",
                fontSize: 16,
                fontWeight: "800",
                marginTop: 5,
              }}
            >
              C**** Y****
            </Text>

            <View style={{ flexDirection: "row", marginLeft: 10 }}>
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
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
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
                (0)
              </Text>
            </View>

            <Text
              style={{
                marginLeft: 10,
                color: "#4d4d4d",
              }}
            >
              Ürün çok kaliteli ve kullanışlı bir ürün ayrıca satıcı aynı gün
              kargoya verdi çok memnunum.
            </Text>
          </View>
          <View style={{ marginVertical: 5 }}>
            <Text
              style={{
                marginLeft: 10,
                color: "#4d4d4d",
                fontSize: 16,
                fontWeight: "800",
                marginTop: 5,
              }}
            >
              C**** Y****
            </Text>

            <View style={{ flexDirection: "row", marginLeft: 10 }}>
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
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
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
                (0)
              </Text>
            </View>

            <Text
              style={{
                marginLeft: 10,
                color: "#4d4d4d",
              }}
            >
              Ürün çok kaliteli ve kullanışlı bir ürün ayrıca satıcı aynı gün
              kargoya verdi çok memnunum.
            </Text>
          </View>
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
        <View style={{ margin: 15 }}>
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
    marginHorizontal: 5,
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
