import React, { useState, useEffect, useContext } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Modal,
  Linking,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Recommended from "../../component/category/Recommended";
import Stars from "react-native-stars";
import RadioButtonRN from "radio-buttons-react-native";
import SelectMultiple from "react-native-select-multiple";
import Modals from "react-native-modal";
import { AuthContext } from "../../context/AuthContext";

const Brand = ({ navigation, route }) => {
  const { id, seller,fm,idm } = route.params || {};
  const handleLinkPress = () => {
    Linking.openURL("https://www.google.com");
  };
  const [modalVisible, setModalVisible] = useState(false);
  const [sellerinfo, setSellerinfo] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const { userInfo } = useContext(AuthContext);

  const [isFollowing, setIsFollowing] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [name, setName] = useState();
  const notificationText = isFollowing
    ? ` ${name} markasını takip etmeye başladınız.`
    : ` ${name} markasını takip etmeyi  bıraktınız.`;

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    setShowNotification(true);

    setTimeout(() => {
      setShowNotification(false);
    }, 1000);
  };

  console.log(id);
  useEffect(() => {
    setName(brand && brand[0].name)
  },[brand])

  //////////////////////////////////////////////////marka bilgisi
  const [brand, setBrand] = useState();
  const BrandApi = async (idm) => {
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/getManufacturer/${idm}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      const result = await response.json();
      // console.log(result);
      if (result) {
        setBrand(result);
      } else {
        setBrand([]);
      }
    } catch (error) {
      console.log("BrandApi " + error);
    }
  };

  useEffect(() => {
    BrandApi(idm);
  }, [idm]);
  console.log(
    "4444444444444444444444444444444444444444444444444444444444444444444444444444444444"
  );
 
  console.log(brand);
  console.log(idm);
  //////////////////////////////////////////////////satıcı ürünleri
  const sellerApi = async (idm) => {
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/getProducts?fm=${idm}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      const result = await response.json();
      // console.log(result);
      if (result) {
        setSellerinfo(result);
      } else {
        setSellerinfo([]);
      }
    } catch (error) {
      console.log("sellerApi " + error);
    }
  };


  useEffect(() => {
    sellerApi(idm);
  }, [idm]);
  console.log(sellerinfo);
  
  // useEffect(() => {
  //   if (filteredProducts.length > 0) {
  //     setTotalProducts(filteredProducts.length);
  //   } else {
  //     if (sellerinfo?.products) {
  //       setTotalProducts(sellerinfo.products.length);
  //     } else {
  //       setTotalProducts(0);
  //     }
  //   }
  //   // setIsFollowing(sellers?.seller[0].isFollowing);
  // }, [filteredProducts, sellerinfo?.products]);
  
  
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
  const addFavorite = async (id) => {
    console.log(id);
    if (!userInfo) {
      Alert.alert(
        "Yapı Sepeti",
        "Uygulamaya Giriş yapmadan favorilere ekleyemezsiniz."
      );
    } else {
      try {
        const response = await fetch(
          `https://webv1.yapisepeti.com.tr/customer/addToWishlist/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              customer_id: userInfo?.customer_id,
              product_id: id,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
      } catch (error) {
        console.log("addFavorite  " + error);
      }
    }
  };
  ///////////////////////////////////////////////////////////////////////////////filtre api
  const [filter, setFilter] = useState();
  const filterApi = async () => {
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/getFilterManufacturer?manufacturer=7958`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      const result = await response.json();
      // console.log(result);
      if (result) {
        setFilter(result);
      } else {
        setFilter([]);
      }
    } catch (error) {
      console.log("FilterApi " + error);
    }
  };


  useEffect(() => {
    filterApi();
  }, []);
  console.log("-----------------------------------------------------------------------------------")
  console.log(filter);


  ///////////////////////////////////////////////////////////////////////////////////filtre alanı
  const [modalKampanya, setModalKampanya] = useState(false);
  const [modalFiltre, setModalFiltre] = useState(false);
  const [modalaltcategory, stModalaltcategory] = useState(false);
  const [modalmarka, setModalmarka] = useState(false);
  const [modalfiyataraligi, setModalfiyataraligi] = useState(false);
  const [modalsatici, setModalfSatici] = useState(false);
  const [modaldaegerlendirme, setModaldegerlendirme] = useState(false);

  const altkategoridata = [];
  for (let index = 0; index < filter?.categories?.length; index++) {
    altkategoridata.push({
      label: filterInfo?.categories[index].name,
      value: filterInfo?.categories[index].category_id,
    });
  }

  const marka = [];
  for (let index = 0; index < filter?.manufacturers?.length; index++) {
    marka.push({
      label: filterInfo?.categories[index].name,
      value: filterInfo?.categories[index].manufacturer_id,
    });
  }

  const fiyataraligi = [];
  for (let index = 0; index < filter?.prices?.length; index++) {
    fiyataraligi.push({
      label:
      filter?.prices[index].min + "-" + filter?.prices[index].max,
      value: filter?.prices[index].min,
    });
  }

  const satici = [];
  for (let index = 0; index < filter?.sellers?.length; index++) {
    satici.push({
      label: filter?.sellers[index].company,
      value: filter?.sellers[index].seller_id,
    });
  }

  const yildiz = [
    {
      label: `1 Yıldız ve Üzeri`,
      value: "1",
    },
    {
      label: "2 Yıldız ve Üzeri",
      value: "2",
    },
    {
      label: "3 Yıldız ve Üzeri",
      value: "3",
    },
    {
      label: "4 Yıldız ve Üzeri",
      value: "4",
    },
  ];

  const animationIn = "slideInLeft";
  const animationOut = "slideOutLeft";
  //////////////////////////////////////////////////////////////////search alanı için 
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    if (sellerinfo && sellerinfo.products && sellerinfo.products.length > 0) {
      const filteredProducts = sellerinfo.products.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProducts(filteredProducts);
      setTotalProducts(filteredProducts.length || sellerinfo?.products?.length || 0);
    }
  }, [searchTerm, sellerinfo]);

  useEffect(() => {
    console.log(filteredProducts);
  }, [filteredProducts]);


  return (
    <SafeAreaView style={{ backgroundColor: "white" }}>
      <View
        style={{
          flexDirection: "row",
          padding: 5,
        }}
      >
        {/* <View
          style={{
            borderRadius: 5,
            justifyContent: "center",
            alignItems: "center",
            width: 120,
            height: 82,
            borderWidth: 1,
            borderColor: "#e6e6e6",
            backgroundColor:"red"
      
          }}
        >
          <Image
            source={{ uri: sellers?.seller[0].picture }}
            resizeMode="contain"
            style={{ width: 80, height: 80 }}
          />
        </View> */}
        <View style={{  flex: 3 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <View style={{}}>
              <View style={{ flexDirection: "row" }}>
                <Text
                  style={{ fontWeight: "700", fontSize: 24, width: 80,textAlign:"center"}}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {brand && brand[0].name}
                </Text>
                {/* <Text style={{ color: "green", fontSize: 12, marginTop: 5 }}>
                  9.4
                </Text> */}
              </View>

              {/* <TouchableOpacity
                onPress={() => {
                  setModalVisible(true);
                }}
              >
                <Text style={{ color: "#ff6000", fontSize: 12 }}>
                  Satıcı Bilgileri
                </Text>
              </TouchableOpacity> */}
            </View>

            {/* <View
              style={{
                flexDirection: "row",
                backgroundColor: "#ff6000",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 5,
                paddingRight: isFollowing ? null : 15,
                paddingLeft: isFollowing ? null : 5,
                paddingHorizontal: isFollowing ? 10 : 5,
                alignItems: "center",
                // marginVertical: 5,
                maxHeight: 30,
              }}
            >
              <TouchableOpacity
                style={{ flexDirection: "row" }}
                onPress={handleFollow}
              >
                {isFollowing ? null : (
                  <Image
                    source={require("../../assets/icons/heart-like.png")}
                    style={{
                      resizeMode: "contain",
                      tintColor: "white",
                      width: 13,
                      height: 13,
                      margin: 5,
                    }}
                  />
                )}
                <Text
                  style={{
                    color: "white",
                    fontWeight: "500",
                    textAlign: isFollowing ? "center" : null,
                  }}
                >
                  {isFollowing ? "Takibi Bırak" : "Takip Et"}
                </Text>
              </TouchableOpacity>
            </View> */}
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Image
                source={require("../../assets/icons/heart-like3.png")}
                style={{
                  resizeMode: "contain",
                  tintColor: "grey",
                  width: 18,
                  height: 18,
                }}
              />
              <Text style={{ fontSize: 12, fontWeight: "700", marginLeft: 2 }}>
                buraya veri eklenmeli
              </Text>
            </View> */}
          </View>
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottomWidth: 1,
          borderBottomColor: "lightgrey",
          paddingHorizontal: 10,
          paddingBottom:5,
        }}
      >
        <View style={{ flexDirection: "row" }}>
          <Text style={{ fontSize: 12, fontWeight: "700" }}>
            {totalProducts}
          </Text>
          <Text style={{ fontSize: 12, marginLeft: 2 }}>Ürün Listeleniyor</Text>
        </View>
        <TouchableOpacity>
          <Image
            source={require("../../assets/icons/share-paylas.png")}
            style={{ width: 30, height: 30, resizeMode: "contain" }}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.boxtwo}>
        <Image
          source={require("../../assets/icons/home/search.png")}
          resizeMode="contain"
          style={{
            width: 30,
            height: 30,
          }}
        />
        <TextInput
          style={styles.input}
          placeholder="Satıcının ürünlerinde ara"
          autoCapitalize="characters"
          placeholderTextColor={"grey"}
          numberOfLines={1}
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View>

      <View style={styles.headerbody2}>
        <TouchableOpacity style={styles.icongroup}
         onPress={() => setModalFiltre(true)}
        >
          <Image
            source={require("../../assets/icons/favorite/filter-filitre.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
              marginRight: 5,
            }}
          />
          <Text style={styles.icontext}> Hızlı Filtrele</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.icongroup2}
         onPress={() => setModalKampanya(true)}
        >
          <Image
            source={require("../../assets/icons/favorite/filter-sirala.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
              marginRight: 5,
            }}
          />
          <Text style={styles.icontext}>Kampanyalılar</Text>
        </TouchableOpacity>
      </View>

       {/* ///////////////////////////////////////////////////////////////////// */}
      {/* kampayalar modal */}
      <Modals
        // animationType="slide"
        transparent={true}
        isVisible={modalKampanya}
        style={{ margin: 0 }}
        animationIn={animationIn}
        animationOut={animationOut}
        onRequestClose={() => {
          setModalKampanya(!modalKampanya);
        }}
      >
        <SafeAreaView style={styles.centeredView}>
          <View style={styles.modalView}>
            <TouchableOpacity onPress={() => setModalKampanya(!modalKampanya)}>
              <Text
                style={{
                  fontWeight: "bold",
                  fontSize: 16,
                  color: "#ff6000",
                  alignSelf: "flex-end",
                }}
              >
                Kapat
              </Text>
            </TouchableOpacity>
            <Text style={styles.modalbodyheadertext}>
              Kampanyalı Ürünleri Sırala
            </Text>
            <View style={styles.modalbody}>
              <Text style={styles.modalbodytext}>En Düşük Fiyat</Text>
              <Text style={styles.modalbodytext}>En Yüksek Fiyat</Text>
              <Text style={styles.modalbodytext}>Yeni Eklenenler</Text>
              <Text style={styles.modalbodytext}>Ücretsiz Kargo</Text>
              <View style={styles.cizgi} />
              <Image
                source={require("../../assets/image/category/avantajliodeme.png")}
                resizeMode="stretch"
                style={styles.modalimage}
              />
              <Image
                source={require("../../assets/image/category/hizlikargo.png")}
                resizeMode="stretch"
                style={styles.modalimage}
              />
              <Image
                source={require("../../assets/image/category/superindirim.png")}
                resizeMode="stretch"
                style={styles.modalimage}
              />
              <Image
                source={require("../../assets/image/category/6aytaksit.png")}
                resizeMode="stretch"
                style={styles.modalimage}
              />
            </View>
          </View>
        </SafeAreaView>
      </Modals>
      {/* filtre modal */}
      <Modals
        // animationType="slide"
        transparent={true}
        isVisible={modalFiltre}
        animationIn={animationIn}
        animationOut={animationOut}
        style={{ margin: 0 }}
        onBackdropPress={() => {
          setModalFiltre(!modalFiltre);
        }}
      >
        <SafeAreaView style={styles.centeredView}>
          <View style={styles.modalView}>
            <ScrollView>
              <TouchableOpacity onPress={() => setModalFiltre(!modalFiltre)}>
                <Text
                  style={{
                    fontWeight: "bold",
                    fontSize: 16,
                    color: "#ff6000",
                    alignSelf: "flex-end",
                  }}
                >
                  Kapat
                </Text>
              </TouchableOpacity>
              <View style={styles.modalinputCard}>
                <Image
                  source={require("../../assets/icons/home/search.png")}
                  resizeMode="contain"
                  style={{
                    width: 30,
                    height: 30,
                  }}
                />
                <TextInput
                  style={styles.modalinput}
                  placeholder="Sonuclarda Ara"
                  autoCapitalize="characters"
                  placeholderTextColor={"grey"}
                  numberOfLines={1}
                />
              </View>
              <View style={styles.cizgi} />
              <View style={styles.modalbody}>
                <TouchableOpacity
                  onPress={() => stModalaltcategory(!modalaltcategory)}
                  style={styles.modalbuttongroup}
                >
                  <Text style={styles.modalkategoritext}>Alt Kategoriler</Text>
                  <Image
                    source={require("../../assets/icons/bottomarrow.png")}
                    resizeMode="contain"
                    style={{
                      width: 15,
                      height: 15,
                      marginLeft: 5,
                    }}
                  />
                </TouchableOpacity>
                {modalaltcategory && (
                  <View>
                    <View style={styles.modalinputCard}>
                      <Image
                        source={require("../../assets/icons/home/search.png")}
                        resizeMode="contain"
                        style={{
                          width: 30,
                          height: 30,
                        }}
                      />
                      <TextInput
                        style={styles.modalinput}
                        placeholder="Kategori Ara"
                        autoCapitalize="characters"
                        placeholderTextColor={"grey"}
                        numberOfLines={1}
                      />
                    </View>
                    <ScrollView style={{ marginTop: 5 }}>
                      <RadioButtonRN
                        data={altkategoridata}
                        box={false}
                        initial={0}
                        circleSize={14}
                        activeColor={"#ff6000"}
                        textColor={"#252525"}
                      />
                    </ScrollView>
                  </View>
                )}
                <View style={styles.cizgi} />
                <TouchableOpacity
                  onPress={() => setModalmarka(!modalmarka)}
                  style={styles.modalbuttongroup}
                >
                  <Text style={styles.modalkategoritext}>Marka</Text>
                  <Image
                    source={require("../../assets/icons/bottomarrow.png")}
                    resizeMode="contain"
                    style={{
                      width: 15,
                      height: 15,
                      marginLeft: 5,
                    }}
                  />
                </TouchableOpacity>
                {modalmarka && (
                  <View>
                    <View style={styles.modalinputCard}>
                      <Image
                        source={require("../../assets/icons/home/search.png")}
                        resizeMode="contain"
                        style={{
                          width: 30,
                          height: 30,
                        }}
                      />
                      <TextInput
                        style={styles.modalinput}
                        placeholder="Markalarda Ara"
                        autoCapitalize="characters"
                        placeholderTextColor={"grey"}
                        numberOfLines={1}
                      />
                    </View>

                    <SelectMultiple
                      rowStyle={{ padding: 5, borderBottomWidth: 0 }}
                      items={marka}
                    />
                  </View>
                )}
                <View style={styles.cizgi} />

                <TouchableOpacity
                  onPress={() => setModalfiyataraligi(!modalfiyataraligi)}
                  style={styles.modalbuttongroup}
                >
                  <Text style={styles.modalkategoritext}>Fiyat Aralığı</Text>
                  <Image
                    source={require("../../assets/icons/bottomarrow.png")}
                    resizeMode="contain"
                    style={{
                      width: 15,
                      height: 15,
                      marginLeft: 5,
                    }}
                  />
                </TouchableOpacity>
                {modalfiyataraligi && (
                  <View>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <View
                        style={[
                          styles.modalinputCard,
                          {
                            height: 40,
                            borderWidth: 1,
                            borderColor: "lightgrey",
                          },
                        ]}
                      >
                        <TextInput
                          style={[styles.modalinput, { width: 70 }]}
                          placeholder="En az"
                          autoCapitalize="characters"
                          placeholderTextColor={"grey"}
                          numberOfLines={1}
                        />
                      </View>
                      <View
                        style={[
                          styles.modalinputCard,
                          {
                            height: 40,
                            borderWidth: 1,
                            borderColor: "lightgrey",
                          },
                        ]}
                      >
                        <TextInput
                          style={[styles.modalinput, { width: 70 }]}
                          placeholder="En Fazla"
                          autoCapitalize="characters"
                          placeholderTextColor={"grey"}
                          numberOfLines={1}
                        />
                      </View>
                      <View
                        style={{
                          backgroundColor: "#fff",
                          shadowColor: "#000",
                          shadowOffset: {
                            width: 0,
                            height: 2,
                          },
                          shadowOpacity: 0.25,
                          shadowRadius: 3.84,
                          elevation: 5,
                          height: 40,
                          alignItems: "center",
                          justifyContent: "center",
                          width: 40,
                        }}
                      >
                        <Image
                          source={require("../../assets/icons/home/search.png")}
                          resizeMode="contain"
                          style={{
                            width: 30,
                            height: 30,
                          }}
                        />
                      </View>
                    </View>

                    <SelectMultiple
                      rowStyle={{ padding: 5, borderBottomWidth: 0 }}
                      items={fiyataraligi}
                    />
                  </View>
                )}
                <View style={styles.cizgi} />

                <TouchableOpacity
                  onPress={() => setModalfSatici(!modalsatici)}
                  style={styles.modalbuttongroup}
                >
                  <Text style={styles.modalkategoritext}>Satıcı</Text>
                  <Image
                    source={require("../../assets/icons/bottomarrow.png")}
                    resizeMode="contain"
                    style={{
                      width: 15,
                      height: 15,
                      marginLeft: 5,
                    }}
                  />
                </TouchableOpacity>
                {modalsatici && (
                  <View>
                    <View style={styles.modalinputCard}>
                      <Image
                        source={require("../../assets/icons/home/search.png")}
                        resizeMode="contain"
                        style={{
                          width: 30,
                          height: 30,
                        }}
                      />
                      <TextInput
                        style={styles.modalinput}
                        placeholder="Satıcı Ara"
                        autoCapitalize="characters"
                        placeholderTextColor={"grey"}
                        numberOfLines={1}
                      />
                    </View>
                    <SelectMultiple
                      rowStyle={{ padding: 5, borderBottomWidth: 0 }}
                      items={satici}
                    />
                  </View>
                )}
                <View style={styles.cizgi} />
                <TouchableOpacity
                  onPress={() => setModaldegerlendirme(!modaldaegerlendirme)}
                  style={styles.modalbuttongroup}
                >
                  <Text style={styles.modalkategoritext}>
                    Değerlendirme Puanı
                  </Text>
                  <Image
                    source={require("../../assets/icons/bottomarrow.png")}
                    resizeMode="contain"
                    style={{
                      width: 15,
                      height: 15,
                      marginLeft: 5,
                    }}
                  />
                </TouchableOpacity>
                {modaldaegerlendirme && (
                  <View style={{ marginTop: 10 }}>
                    <SelectMultiple
                      rowStyle={{ padding: 5, borderBottomWidth: 0 }}
                      items={yildiz}
                      renderLabel={(item) => (
                        <View style={{ flexDirection: "row" }}>
                          <Image
                            source={require("../../assets/icons/star.png")}
                            resizeMode="contain"
                            style={{
                              width: 18,
                              height: 18,
                              tintColor: "#ffd700",
                              marginRight: 5,
                            }}
                          />
                          <Text>{item}</Text>
                        </View>
                      )}
                    ></SelectMultiple>
                  </View>
                )}
              </View>
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modals>
      {/* /////////////////////////////////////////////////////////////////////////////////////// */}
      <ScrollView style={{ marginBottom: 10 }}>
        <View style={styles.productBody}>
        {filteredProducts.length > 0
            ? filteredProducts.map((item, index) => (
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate("Category", {
                      screen: "Urun Detayı",
                      params: {
                        id: item.product_id,
                      },
                    })
                  }
                  key={index}
                  style={styles.productcard}
                >
                  <Image
                    source={{ uri: item.image }}
                    resizeMode="stretch"
                    style={styles.productImage}
                  />
                  <Text numberOfLines={2} style={styles.productname}>
                    {item.name}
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
                    <Text>({item.ratingCount})</Text>
                  </View>

                  <View style={styles.discount}>
                    <Text style={styles.firstDiscountext}>{item.price} TL</Text>
                    <Text style={styles.secondDiscountext}>
                      %{item.discountRate}
                    </Text>
                  </View>
                  <Text style={[styles.price, { color: "#252525" }]}>
                    {item.special} TL
                  </Text>

                  <TouchableOpacity
                    onPress={() => addBasket(item.product_id)}
                    style={styles.addBasket}
                  >
                    <Text>SEPETE EKLE</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => addFavorite(item.product_id)}
                    style={styles.favoritebuton}
                  >
                    <Image
                      source={require("../../assets/icons/favorite.png")}
                      resizeMode="contain"
                      style={{
                        width: 20,
                        height: 20,
                      }}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.sharebuton}>
                    <Image
                      source={require("../../assets/icons/share.png")}
                      resizeMode="contain"
                      style={{
                        width: 20,
                        height: 20,
                      }}
                    />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))
            : sellerinfo?.products?.map((item, index) => (
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate("Category", {
                      screen: "Urun Detayı",
                      params: {
                        id: item.product_id,
                      },
                    })
                  }
                  key={index}
                  style={styles.productcard}
                >
                  <Image
                    source={{ uri: item.image }}
                    resizeMode="stretch"
                    style={styles.productImage}
                  />
                  <Text numberOfLines={2} style={styles.productname}>
                    {item.name}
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
                    <Text>({item.ratingCount})</Text>
                  </View>

                  <View style={styles.discount}>
                    <Text style={styles.firstDiscountext}>{item.price} TL</Text>
                    <Text style={styles.secondDiscountext}>
                      %{item.discountRate}
                    </Text>
                  </View>
                  <Text style={[styles.price, { color: "#252525" }]}>
                    {item.special} TL
                  </Text>

                  <TouchableOpacity
                    onPress={() => addBasket(item.product_id)}
                    style={styles.addBasket}
                  >
                    <Text>SEPETE EKLE</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => addFavorite(item.product_id)}
                    style={styles.favoritebuton}
                  >
                    <Image
                      source={require("../../assets/icons/favorite.png")}
                      resizeMode="contain"
                      style={{
                        width: 20,
                        height: 20,
                      }}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.sharebuton}>
                    <Image
                      source={require("../../assets/icons/share.png")}
                      resizeMode="contain"
                      style={{
                        width: 20,
                        height: 20,
                      }}
                    />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}

        </View>
      </ScrollView>
      {showNotification && (
        <LinearGradient
          colors={["#fda13d", "#ff3d4e"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.notification}
        >
          <View>
            <Text
              style={{ textAlign: "center", color: "white", fontWeight: "900" }}
            >
              {notificationText}
            </Text>
          </View>
        </LinearGradient>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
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
  favorite: {
    // height: '19%',
  },
  boxtwo: {
    backgroundColor: "#fff",
    paddingHorizontal: 5,
    margin: 10,
    borderRadius: 10,
    flexDirection: "row",
    // borderWidth: 1,
    borderColor: "#95a99b",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    alignItems: "center",
    marginTop: 10,
  },
  input: {
    width: "85%",
    fontSize: 16,
    height: "100%",
  },
  headerbody2: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    borderRadius: 10,
    // height: '20%',
    paddingHorizontal: 10,
    paddingVertical: 5,
    // borderWidth: 1,
    borderColor: "lightgrey",
    marginHorizontal: 10,
    marginVertical: 5,
    // borderColor: '#95a99b',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  icongroup: {
    paddingVertical: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRightWidth: 1,
    flex: 1,
    borderRightColor: "lightgrey",
  },
  icongroup2: {
    paddingVertical: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  icontext: {
    color: "#5b5b5b",
    fontSize: 16,
    fontWeight: "600",
  },
  filterMenu: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
  },
  productBody: {
    width: "100%",
    height: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    // justifyContent: 'center',
    padding: 10,
    marginBottom: 250,
  },
  slide: {
    width: 150,
    height: "100%",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    margin: 10,
  },
  sliderImage: {
    height: 100,
    width: "100%",
    margin: 10,
    marginBottom: 40,
  },
  headertext: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 15,
    marginBottom: 20,
  },

  bottomarrow: {
    width: 10,
    height: 10,
    tintColor: "#008000",
  },

  addBasket: {
    alignSelf: "center",
    marginTop: 10,
    borderWidth: 1,
    padding: 5,
    width: "100%",
    alignItems: "center",
  },

  productcard: {
    width: "44%",
    height: 350,
    alignItems: "flex-start",
    justifyContent: "space-around",
    margin: 10,
    position: "relative",
    // marginBottom: 20,
  },
  productImage: {
    height: 180,
    width: "90%",
    margin: 10,
  },
  price: {
    fontSize: 16,
    color: "#252525",
    fontWeight: "600",
    marginLeft: 10,
    marginTop: 10,
  },
  addBasket: {
    alignSelf: "center",
    marginTop: 10,
    borderWidth: 1,
    padding: 5,
    width: "100%",
    alignItems: "center",
    borderRadius: 5,
  },
  productname: {
    marginBottom: 20,
    marginLeft: 10,
  },
  star: {
    flexDirection: "row",
    marginLeft: 10,
  },
  starIcon: {
    tintColor: "darkgrey",
    width: 15,
    height: 15,
    marginRight: 5,
  },
  favoritebuton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#fff",
    padding: 5,
    borderRadius: 100,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  sharebuton: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#fff",
    padding: 5,
    borderRadius: 100,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  discount: {
    flexDirection: "row",
    marginTop: 10,
    marginLeft: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  firstDiscountext: {
    color: "darkgrey",
    marginRight: 10,
    color: "darkgrey",
    textDecorationLine: "line-through",
    fontSize: 16,
  },
  secondDiscountext: {
    fontSize: 16,
    color: "#008000",
    fontWeight: "600",
  },
  cizgi: {
    borderBottomWidth: 2,
    marginTop: 40,
    marginBottom: 30,
    borderColor: "darkgrey",
  },
  centeredView: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    // marginTop: 22,
    height: "80%",
  },
  modalView: {
    // margin: 20,
    backgroundColor: "white",
    padding: 20,
    // alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    height: "91%",
  },
  modalbody: {
    height: "100%",
    width: 230,
    padding: 10,
    marginTop: 5,
  },
  modalbodyheadertext: {
    marginTop: 20,
    fontSize: 14,
    color: "#252525",
    fontWeight: "700",
  },
  modalbodytext: {
    marginBottom: 5,
    color: "#252525",
  },
  cizgi: {
    borderWidth: 1,
    borderColor: "lightgrey",
    marginTop: 10,
    marginBottom: 20,
  },
  modalimage: {
    width: "100%",
    height: 100,
    marginBottom: 10,
  },
  modalbuttongroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  modalinputCard: {
    backgroundColor: "#fff",
    padding: 5,
    marginBottom: 10,
    borderRadius: 5,
    flexDirection: "row",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    alignItems: "center",
    marginTop: 10,
  },
  modalinput: {
    // width: '90%',
    fontSize: 16,
    height: "100%",
  },
  modalkategoritext: {
    fontSize: 14,
    color: "#252525",
    fontWeight: "700",
  },
});

export default Brand;
