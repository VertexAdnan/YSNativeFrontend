import React, { useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
} from "react-native";
import Recommended from "../../component/category/Recommended";
import LinearGradient from "react-native-linear-gradient";
import Evaluate from "../ProductDetailScreen/Evaluate";
import Stars from "react-native-stars";
import Swiper from "react-native-swiper";
import { AuthContext } from "../../context/AuthContext";
import EvaluateApprove from "../ProductDetailScreen/EvaluateApprove";
import ProductReview from "../ProductDetailScreen/ProductReview";
import Offer from "../../component/home/Offer";
import Share from "react-native-share";

const ProductDetail = ({ navigation, route }) => {
  const { id } = route.params || {};
  const [productInfo, setProductinfo] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleQ, setModalVisibleQ] = useState(false);
  
  

  const handleOpenModalQ = () => {
    setModalVisibleQ(true);
  };
  // Q olanlar soru sora ait

  const [similars, setSimilars] = useState([]);
  const [offered, setOffered] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const notificationText = "Ürün sepetinize eklendi";
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  const handleBasket = () => {
    setShowNotification(true);

    setTimeout(() => {
      setShowNotification(false);
    }, 1000);
  };

  const [option, setOption] = useState("");
  const { userInfo } = useContext(AuthContext);

  const handleOpenModal = () => {
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const [activeTab, setActiveTab] = useState("");

  const toggleTab = (tabName) => {
    if (activeTab === tabName) {
      setActiveTab("");
    } else {
      setActiveTab(tabName);
    }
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

      if (result) {
        setProductinfo(result.response);
      }
    } catch (error) {
      console.log("getProductdetail  " + error);
    }
  };

  const getSimilars = async (id) => {
    try {
      const response = await fetch(
        `https://enigma.yapisepeti.com.tr/api/product/getSimilars/${id}`,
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

      if (result) {
        setSimilars(result.products);
      }
    } catch (error) {
      console.log("getSimilars  " + error);
    }
  };

  // https://webv1.yapisepeti.com.tr/product/getOffered/5000 Önerilen ürünler

  const getOffered = async (id) => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/product/getOffered/${id}`,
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

      if (result) {
        setOffered(result.products.products);
      }
    } catch (error) {
      console.log("getOffered  " + error);
    }
  };

  useEffect(() => {
    getProductdetail(id);
    getSimilars(id);
    getOffered(id);
  }, [id]);
  // console.log(productInfo);

  console.log("/////////////////////////////////////////////7");
  




  const sizeData = ["38", "39", "40", "41", "42", "43"];
  const [sizeIndex, setSizeIndex] = useState(-1);
  const handlePressSize = (index) => {
    setSizeIndex(index);
  };

  const colorData = ["kahve", "siyah", "taba", "bordo", "beyaz"];
  const [colorIndex, setColorIndex] = useState(-1);
  const handlePressColor = (index) => {
    setColorIndex(index);
  };

  const aksesuarData = ["istiyorum", "istemiyorum"];
  const [aksesuarIndex, setAksesuarIndex] = useState(-1);
  const handlePressAksesuar = (index) => {
    setAksesuarIndex(index);
  };

  const addBasket = async (id) => {
    //     https://webv1.yapisepeti.com.tr/cart/addToCart/{product_id}  *sepete ekle

    // tip: POST
    // Parametreler:
    // quantity,
    // customer_id (eğer giriş yapmışsa)
    // option seçilmişse eğer sku_id
    try {
      setIsloading(true);
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/cart/addToCart/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
          body: JSON.stringify({
            customer_id: userInfo?.customer_id,
            option: option,
            quantity: 1,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);
      setIsloading(false);
    } catch (error) {
      console.log("addBasket  " + error);
      setIsloading(false);
    }
  };


console.log(productInfo)
  const onShare = async () => {
    const shareOptions = {
      title: 'Yapı Sepeti',
      url: ` https://www.yapisepeti.com.tr/getProduct/${productInfo?.href}`,

    };
    try {
      const shareResponse = await Share.open(shareOptions);
    } catch (error) {
      console.log('Error=>', error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      {loading ? (
          <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            height: 500,
          }}
        >
          <Image
            source={require("../../assets/animated/loading.gif")}
            style={{ width: 120, height: 120 }}
          />
        </View>
      ) : (
        //   <View style={{justifyContent:"center",alignItems:"center"}}>
        //   <Image
        //     style={{width:100,height:100}}
        //     source={require("../../assets/icons/Loading.gif")}
        //     resizeMode="contain"
        //   />
        // </View>
        <>
          <ScrollView style={{ flex: 1, height: "100%" }}>
            <View style={{ position: "relative" }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  position: "absolute",
                  zIndex: 1,
                  width: "100%",
                  padding: 10,
                }}
              >
                <TouchableOpacity
                  onPress={() => navigation.goBack()}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 50,
                    backgroundColor: "white",
                    justifyContent: "center",
                    alignItems: "center",
                    shadowColor: "black",
                    shadowOffset: {
                      width: 0,
                      height: 2,
                    },
                    shadowOpacity: 0.25,
                    shadowRadius: 3.84,
                    elevation: 5,
                  }}
                >
                  <Image
                    source={require("../../assets/icons/left.png")}
                    resizeMode="cover"
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 20,
                      tintColor: "black",
                    }}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 50,
                    backgroundColor: "white",
                    justifyContent: "center",
                    alignItems: "center",
                    shadowColor: "black",
                    shadowOffset: {
                      width: 0,
                      height: 2,
                    },
                    shadowOpacity: 0.25,
                    shadowRadius: 3.84,
                    elevation: 5,
                  }}
                  onPress={onShare}
                >
                  <Image
                    style={{ width: 30, height: 30 }}
                    resizeMode="contain"
                    source={require("../../assets/icons/share.png")}
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.sliderContainer}>
                <Swiper
                  showsPagination={true}
                  showsButtons={false}
                  loop
                  activeDotColor="#ff6000"
                  paginationStyle={{ position: "absolute", bottom: 1 }}
                >
                  <View
                    style={{
                      flex: 1,
                    }}
                  >
                    <Image
                      source={{ uri: productInfo?.image }}
                      style={styles.productImage}
                      resizeMode="contain"
                      // size={200}
                    />
                  </View>

                  {productInfo &&
                    productInfo.images[0] !== undefined &&
                    productInfo.images.map((item, index) => (
                      <View
                        style={{
                          flex: 1,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                        key={index}
                      >
                        <Image
                          source={{ uri: item.image }}
                          style={styles.productImage}
                          resizeMode="stretch"
                          size={200}
                        />
                      </View>
                    ))}
                </Swiper>
              </View>
            </View>
            {productInfo && (
              <View style={styles.container}>
                <Text style={styles.product_title}>{productInfo.name}</Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: 10,
                  }}
                >
                  <Text style={styles.pruduct_Type1}>
                    {productInfo.model} {productInfo.category}
                  </Text>
                  <TouchableOpacity onPress={() => {
                      navigation.navigate("Category", {
                        screen: "Marka",
                        params: {
                          id: productInfo.seller_id,
                          seller: productInfo.seller,
                          idm:productInfo.manufacturer_id,
                          fm:productInfo.fm,
                        },
                      });
                    }}>
                  <Text style={styles.pruduct_Type2}>
                    {productInfo.manufacturer}
                  </Text>
                  </TouchableOpacity>
                </View>
                <View style={{ flexDirection: "row", marginTop: 5 }}>
                  <View style={styles.star}>
                    <Stars
                      default={productInfo.rate}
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
                    <Text>{productInfo.rateCount}</Text>
                  </View>
                  {/* </View> */}
                  <View
                    style={{
                      flexDirection: "row",
                      flex: 1,
                      justifyContent: "center",
                    }}
                  >
                    <Text style={styles.score_text}>Stok:</Text>
                    <Text style={styles.score}>{productInfo.quantity}+ </Text>
                  </View>
                  
                  <Text
                    style={{ flex: 1, textAlign: "right", color: "#5b5b5b" }}
                  >
                    {productInfo.sku}
                  </Text>
                 
                </View>
                <View style={styles.shop}>
                  <TouchableOpacity
                    style={styles.shop_container}
                    onPress={() => {
                      // navigation.navigate("Satıcı");
                      navigation.navigate("Category", {
                        screen: "Satıcı",
                        params: {
                          id: productInfo?.seller_id,
                          seller: productInfo?.seller,
                          seller_href:productInfo?.seller_href
                        },
                      });
                    }}
                  >
                    <Text style={styles.shop_title}>Satıcı:</Text>
                    <Text style={styles.shop_name}>{productInfo.seller}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.question_container}
                    onPress={handleOpenModalQ}
                  >
                    <Text style={styles.question}>Soru Sor?</Text>
                  </TouchableOpacity>
                </View>
                {/* soru sor modal */}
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
                {/* option kısmı */}
                {productInfo &&
                  productInfo.options[0] !== undefined &&
                  productInfo?.option?.map((item, index) => (
                    <View key={index} style={styles.size_container}>
                      <View style={styles.size_text_container}>
                        <Text style={styles.size_t}>{item.name}</Text>
                      </View>
                      <ScrollView
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{
                          flexDirection: "row",
                          alignItems: "center",
                        }}
                      >
                        <TouchableOpacity
                          key={index}
                          onPress={() => setOption(item.sku)}
                          style={[
                            styles.size_button,
                            sizeIndex === index && styles.active_size_button,
                          ]}
                        >
                          <Text>{item.option_value}</Text>
                        </TouchableOpacity>
                        {/* {sizeData.map((item, index) => (
                      <TouchableOpacity
                        key={index}
                        onPress={() => handlePressSize(index)}
                        style={[
                          styles.size_button,
                          sizeIndex === index && styles.active_size_button,
                        ]}
                      >
                        <Text>{item}</Text>
                      </TouchableOpacity>
                    ))} */}
                      </ScrollView>
                    </View>
                  ))}

                <View style={styles.modal_container}>
                  <TouchableOpacity
                    style={styles.modal_row}
                    onPress={() => {
                      toggleTab("description");
                      // navigation.navigate("Urun Icerigi");
                      navigation.navigate("Category", {
                        screen: "Urun Icerigi",
                        params: {
                          description: productInfo.description,
                          id: productInfo?.product_id,
                        },
                      });
                    }}
                  >
                    <Text style={styles.modal_text}>Ürün Açıklaması</Text>
                    <Image
                      source={require("../../assets/icons/next.png")}
                      resizeMode="stretch"
                      style={styles.nextIcon}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.modal_row}
                    onPress={() => {
                      toggleTab("questions");
                      // navigation.navigate("Urun Icerigi");
                      navigation.navigate("Category", {
                        screen: "Urun Icerigi",
                        params: {
                          description: productInfo.description,
                          id: productInfo?.product_id,
                          layoutIndex: 2,
                        },
                      });
                    }}
                    // onPress={() => {
                    //   toggleTab("questions");
                    //   navigation.navigate("Urun Icerigi", {
                    //     layoutIndex: 2,
                    //     id: productInfo?.product_id,
                    //   });
                    // }}
                  >
                    <Text style={styles.modal_text}>Ürün Soruları</Text>
                    <Image
                      source={require("../../assets/icons/next.png")}
                      resizeMode="stretch"
                      style={styles.nextIcon}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.modal_row}
                    onPress={() => {
                      toggleTab("installment");
                      // navigation.navigate("Urun Icerigi");
                      navigation.navigate("Category", {
                        screen: "Urun Icerigi",
                        params: {
                          description: productInfo.description,
                          id: productInfo?.product_id,
                          layoutIndex: 1,
                        },
                      });
                    }}
                  >
                    <Text style={styles.modal_text}>Taksit Seçenekleri</Text>
                    <Image
                      source={require("../../assets/icons/next.png")}
                      resizeMode="stretch"
                      style={styles.nextIcon}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.modal_row}
                    onPress={() => {
                      toggleTab("cancel");
                      navigation.navigate("Category", {
                        screen: "Urun Icerigi",
                        params: {
                          description: productInfo.description,
                          id: productInfo?.product_id,
                          layoutIndex: 5,
                        },
                      });
                    }}
                  >
                    <Text style={styles.modal_text}>
                      İptal ve İade Koşulları
                    </Text>
                    <Image
                      source={require("../../assets/icons/next.png")}
                      resizeMode="stretch"
                      style={styles.nextIcon}
                    />
                  </TouchableOpacity>
                </View>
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
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      margin: 10,
                      fontSize: 18,
                      fontWeight: "700",
                      color: "#4d4d4d",
                    }}
                  >
                    Benzer Ürünler
                  </Text>
                  <ScrollView horizontal>
                    {similars &&
                      similars.map((item, index) => (
                        <Recommended
                          userInfo={userInfo}
                          productInfo={productInfo}
                          key={index}
                          data={item}
                        />
                      ))}
                  </ScrollView>
                </View>

                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      margin: 10,
                      fontSize: 18,
                      fontWeight: "700",
                      color: "#4d4d4d",
                    }}
                  >
                    Önerilenler
                  </Text>
                  <ScrollView horizontal>
                    {offered &&
                      offered.map((item, index) => (
                        <Recommended
                          userInfo={userInfo}
                          key={index}
                          dataO={item}
                        />
                      ))}
                  </ScrollView>
                </View>

                {/* <View>
                  <Text style={{ flex: 1, height: 60 }}></Text>
                </View> */}
              </View>
            )}
          </ScrollView>
          <View style={styles.bottomView}>
            <View
              style={{
                alignItems: "center",
                marginVertical: 10,
              }}
            >
              <Text
                style={{
                  textDecorationLine: "line-through",
                  fontWeight: "700",
                }}
              >
                {productInfo && productInfo.price}TL
              </Text>
              <Text style={styles.priceText}>
                {productInfo && productInfo.special} TL
              </Text>
            </View>

            <View style={{ marginTop: -20 }}>
              {productInfo && productInfo.mpn === "1" && (
                <Image
                  source={require("../../assets/icons/sepet/freeCargo2.png")}
                  resizeMode="contain"
                  style={styles.kargoIcon}
                />
              )}
            </View>
            <LinearGradient
              colors={["#fda13d", "#ff3d4e"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <TouchableOpacity
                onPress={() => {
                  addBasket(productInfo.product_id);
                  handleBasket();
                }}
              >
                {isLoading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Sepete Ekle</Text>
                )}
              </TouchableOpacity>
            </LinearGradient>
          </View>
          {showNotification && (
            <LinearGradient
              colors={["#fda13d", "#ff3d4e"]}
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 2 }}
              style={styles.notification}
            >
              <View>
                <Text
                  style={{
                    textAlign: "center",
                    color: "white",
                    fontWeight: "900",
                  }}
                >
                  {notificationText}
                </Text>
              </View>
            </LinearGradient>
          )}
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  sliderContainer: {
    height: 250,
    width: "100%",
    justifyContent: "center",
    alignSelf: "center",
    borderRadius: 8,
    marginTop: 15,
  },
  productImage: {
    height: 250,
    width: 250,
    alignSelf: "center",
  },
  container: {
    margin: 10,
  },
  product_title: {
    color: "#4d4d4d",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 5,
  },
  pruduct_Type1: {
    color: "#4d4d4d",
    fontSize: 14,
    fontWeight: "400",
  },
  pruduct_Type2: {
    color: "#ff6000",
    fontSize: 14,
    fontWeight: "700",
  },

  star: {
    flexDirection: "row",
    // marginLeft: 10,
    flex: 1,
  },
  nextIcon: {
    width: 30,
    height: 30,
    tintColor: "#4d4d4d",
  },
  kargoIcon: {
    width: 70,
    height: 70,
    flex: 1,
  },
  question_Icon: {
    width: 20,
    height: 20,
    tintColor: "#4d4d4d",
    marginHorizontal: 5,
  },
  starIcon: {
    tintColor: "darkgrey",
    width: 18,
    height: 18,
    marginRight: 5,
  },
  score_text: {
    marginRight: 5,
    color: "#5b5b5b",
  },
  score: {
    color: "#33cc66",
  },
  shop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
    padding: 5,
  },
  shop_container: {
    flexDirection: "row",
    backgroundColor: "#e8f8ff",
    flex: 3,
    padding: 10,
    borderBottomLeftRadius: 5,
    borderTopLeftRadius: 5,
  },
  shop_title: {
    fontSize: 14,
    fontWeight: "800",
  },
  shop_name: {
    color: "#006a80",
    marginLeft: 5,
    fontSize: 14,
    fontWeight: "700",
    color: "#006a80",
  },
  question_container: {
    flex: 1,
    backgroundColor: "#e6e6e6",
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  question: {
    fontWeight: "800",
    color: "#5b5b5b",
  },
  size_container: {
    flexDirection: "row",

    marginTop: 15,
  },
  size_text: {
    color: "#4d4d4d",
    fontWeight: "700",
    width: 60,
  },
  size_text_container: {
    width: 90,
    paddingHorizontal: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  modal_container: {
    paddingHorizontal: 5,
    marginVertical: 20,
    borderBottomWidth: 2,
    borderTopWidth: 2,
    paddingVertical: 10,
    borderBottomColor: "lightgrey",
    borderTopColor: "lightgrey",
  },
  modal_container1: {
    flexDirection: "row",
    paddingHorizontal: 15,
    marginVertical: 20,
    borderWidth: 2,
    paddingVertical: 10,
    borderColor: "lightgrey",
    borderRadius: 5,
  },
  modal_row: {
    flexDirection: "row",
    justifyContent: "space-between",
    margin: 10,
  },
  modal_row1: {
    margin: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  modal_text: {
    color: "#4d4d4d",
    fontWeight: "700",
    fontSize: 16,
  },
  product_text: {
    marginVertical: 20,
    // color:"#5b5b5b",
    fontWeight: "700",
    fontSize: 16,
  },
  question_buton: {
    backgroundColor: "#ff6000",
    padding: 8,
    width: "30%",
    marginHorizontal: 5,
    borderRadius: 5,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  question_text: {
    color: "white",
    fontWeight: "700",
  },
  pay_container: {
    flexDirection: "row",
    backgroundColor: "#e6e6e6",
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
    flex: 1,
    color: "#4d4d4d",
    fontWeight: "700",
    paddingVertical: 10,
    textAlign: "center",
  },
  pay_text3: {
    flex: 1,
    color: "#4d4d4d",
    paddingVertical: 10,
    textAlign: "center",
    borderWidth: 1,
    borderColor: "white",
  },
  pay_text2: {
    flex: 1,
    color: "#4d4d4d",
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "white",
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
  //   basket_container:{
  //     position: 'absolute',
  //     left: 0,
  //     right: 0,
  //     bottom: 0,
  //     height: 50,
  //     backgroundColor: 'grey',
  //     alignItems: 'center',
  //     justifyContent: 'center',

  //   }
  bottomView: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    borderTopWidth: 3,
    borderBottomWidth: 3,
    borderBottomColor: "#ccc",
    borderTopColor: "#ccc",
  },
  button: {
    backgroundColor: "orange",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    //  flex:1,
    marginVertical: 10,
    width: 140,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  priceText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4d4d4d",
  },
  size_button: {
    justifyContent: "center",
    alignItems: "center",
    width: 90,
    height: 40,
    borderWidth: 1,
    borderColor: "#e6e6e6",
    marginHorizontal: 2,
    borderRadius: 5,
    shadowColor: "lightgrey",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 2,
  },
  active_size_button: {
    borderColor: "orange",
    borderWidth: 2,
  },
  size_text: {
    fontSize: 16,
    color: "#3d3d3d",
  },
  active_size_text: {
    color: "orange",
  },
  size_t: {
    width: 100,
    paddingLeft: 10,
    color: "#3d3d3d",
    fontWeight: "700",
  },
  notification: {
    marginTop: 20,
    alignSelf: "center",
    color: "white",
    padding: 20,
    borderRadius: 10,
    position: "absolute",
    // top: 20,
    // right: -20,
    // left: 20,
    // bottom: -20,
    zIndex: 2,
  },
});

export default ProductDetail;
