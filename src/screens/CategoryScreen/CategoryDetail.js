import React, { useRef, useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  FlatList,
  Alert,
} from "react-native";
import Footyer from "../../component/home/Footyer";
import LinearGradient from "react-native-linear-gradient";
import SelectMultiple from "react-native-select-multiple";
import Modal from "react-native-modal";
import Stars from "react-native-stars";
import { AuthContext } from "../../context/AuthContext";
import Share from "react-native-share";

// const API_BASE_URL = "https://enigma.yapisepeti.com.tr/api/category";

const API_BASE_URL = "https://webv2.yapisepeti.com.tr/getProducts";

const fetchProducts = async (id, page) => {
  const url = `${API_BASE_URL}?path=${id}&page=${page}`;
  const response = await fetch(url);
  const data = await response.json();
  return data;
};

const filterProducts = async (path, seller, fc, fm, page) => {
  const url = `${API_BASE_URL}?path=${path}&seller=${seller}&fc=${fc}&fm=${fm}&page=${page}`;
  const response = await fetch(url);
  const data = await response.json();
  return data;
};

const CategoryDetail = ({ route, navigation }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const scrollViewRef = useRef(null);
  const { id, name, href } = route.params || {};
  const [categories, setCategories] = useState([]);
  const [modalKampanya, setModalKampanya] = useState(false);
  const [modalFiltre, setModalFiltre] = useState(false);
  const [modalaltcategory, stModalaltcategory] = useState(false);
  const [modalmarka, setModalmarka] = useState(false);
  const [modalfiyataraligi, setModalfiyataraligi] = useState(false);
  const [modalsatici, setModalfSatici] = useState(false);
  const [modaldaegerlendirme, setModaldegerlendirme] = useState(false);
  const [filterInfo, setFilterınfo] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [filterloading, setFilterloading] = useState(false);
  const { userInfo } = useContext(AuthContext);
  const [altkategorifilter, setAltkategorifilter] = useState([]);
  const [filtremarka, setFiltremarka] = useState([]);
  const [fiyataraligifilter, setFiyataraligifilter] = useState([]);
  const [saticifilter, setSaticifilter] = useState([]);
  const [yildizfilter, setYildizfilter] = useState([]);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [sepetLoading, setSepetloading] = useState(false);
  const [loadingid, setLoadingid] = useState("");
  const [text, setText] = useState("");
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    if (showMessage) {
      const timer = setTimeout(() => {
        setShowMessage(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [showMessage]);

  const filterMenu = async (id) => {
    try {
      setFilterloading(true);
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/getFilter?path=${id}`,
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
        setFilterınfo(result);
        setCategories(result.categories);
        setFilterloading(false);
      }
    } catch (error) {
      console.log("filterMenu  " + error);
      setFilterloading(false);
    }
  };

  const fetchMoreProducts = async (id, page) => {
    try {
      setLoading(true);
      const data = await fetchProducts(id, page);
      if (data.products.length > 0) {
        setProducts([...products, ...data.products]);
        setPage(page + 1);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const leftFilter = async (id, seller, fc, fm, page) => {
    try {
      setLoading(true);
      const data = await filterProducts(id, seller, fc, fm, page);
      if (data.products.length > 0) {
        setProducts([...products, ...data.products]);
        setPage(page + 1);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMoreProducts(id, page);
  }, [id, page]);

  useEffect(() => {
    filterMenu(id);
  }, [id]);

  const handlePrevButton = () => {
    if (selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
      scrollViewRef.current?.scrollTo({
        x: selectedIndex * 120 - 120,
        y: 0,
        animated: true,
      });
    }
  };

  const handleNextButton = () => {
    if (selectedIndex < categories.length - 1) {
      setSelectedIndex(selectedIndex + 1);
      scrollViewRef.current?.scrollTo({
        x: selectedIndex * 120 + 120,
        y: 0,
        animated: true,
      });
    }
  };

  const filtered = async (id, page) => {
    setProducts([]);
    try {
      setLoading(true);
      const data = await fetchProducts(id, page);
      if (data.products.length > 0) {
        setProducts((prevProducts) => [...prevProducts, ...data.products]);
        setPage((prevPage) => prevPage + 1);
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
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

  const addBasket = async (id) => {
    console.log(id);
    setLoadingid(id);
    try {
      setSepetloading(true);
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/cart/addToCart/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
          body: JSON.stringify({
            customer_id: userInfo ? userInfo?.customer_id : "",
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
      if (result.error === false) {
        setLoadingid("");
        setSepetloading(false);
        setShowMessage(true);
      } else {
        setLoadingid("");
        setSepetloading(false);
        setShowMessage(false);
      }
    } catch (error) {
      console.log("addBasket  " + error);
      setLoadingid("");
      setSepetloading(false);
    }
  };

  const altkategoridata = [];
  for (let index = 0; index < filterInfo?.categories?.length; index++) {
    altkategoridata.push({
      label: filterInfo?.categories[index].name,
      value: filterInfo?.categories[index].category_id,
    });
  }

  const marka = [];
  for (let index = 0; index < filterInfo?.manufacturers?.length; index++) {
    marka.push({
      label: filterInfo?.categories[index].name,
      value: filterInfo?.categories[index].manufacturer_id,
    });
  }

  const fiyataraligi = [];
  for (let index = 0; index < filterInfo?.prices?.length; index++) {
    fiyataraligi.push({
      label:
        filterInfo?.prices[index].min + "-" + filterInfo?.prices[index].max,
      value: filterInfo?.prices[index].min,
    });
  }

  const satici = [];
  for (let index = 0; index < filterInfo?.sellers?.length; index++) {
    satici.push({
      label: filterInfo?.sellers[index].company,
      value: filterInfo?.sellers[index].seller_id,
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
  // https://www.yapisepeti.com.tr/{product_href}
  // https://webv2.yapisepeti.com.tr/getProduct/sharky-774-ultrasonic-kalorimetre-ultrasonic-kalorimetre-rf-li-975

  const onShare = async (href) => {
    const shareOptions = {
      title: "Yapı Sepeti",
      url: ` https://www.yapisepeti.com.tr/getProduct/${href}`,
    };
    try {
      const shareResponse = await Share.open(shareOptions);
    } catch (error) {
      console.log("Error=>", error);
    }
  };
  const categoryShare = async () => {
    const shareOptions = {
      title: "Yapı Sepeti",
      url: `${href}`,
    };
    try {
      const shareResponse = await Share.open(shareOptions);
    } catch (error) {
      console.log("Error=>", error);
    }
  };
  const renderItem = ({ item }) => (
    <TouchableOpacity
      key={item.product_id}
      onPress={() =>
        navigation.navigate("Category", {
          screen: "Urun Detayı",
          params: {
            id: item.product_id,
          },
        })
      }
      style={styles.productcard}
    >
      <Image
        source={{ uri: item.image }}
        resizeMode="contain"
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
        <Text style={{ color: "#333333", fontSize: 14 }}>
          {item.ratingCount}
        </Text>
      </View>
      {item.discounted === true ? (
        <>
          <View style={styles.discount}>
            <Text style={styles.firstDiscountext}>{item.price}</Text>
            <Text style={styles.secondDiscountext}>%{item.discountRate}</Text>
          </View>
          <Text style={[styles.price, { color: "#008000" }]}>
            {item.special}
          </Text>
        </>
      ) : (
        <Text style={styles.price}>{item.price} TL</Text>
      )}

      <TouchableOpacity
        onPress={() => addBasket(item.product_id)}
        style={styles.addBasket}
      >
        {sepetLoading && loadingid === item.product_id ? (
          <ActivityIndicator size="small" color="#ff6000" />
        ) : (
          <Text style={{ color: "#333333", fontSize: 14 }}>SEPETE EKLE</Text>
        )}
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
      <TouchableOpacity
        onPress={() => onShare(item.href)}
        style={styles.sharebuton}
      >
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
  );

  const renderFooter = () => {
    if (loading || filterloading) {
      return (
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            backgroundColor: "#fff",
          }}
        >
          <Image
            source={require("../../assets/animated/loading.gif")}
            style={{ width: 150, height: 150 }}
          />
        </View>
      );
    }
    return <Footyer visible={true} />;
  };
  useEffect(() => {
    if (text !== "") {
      navigation.navigate("Ara");
      setText("");
    }
  }, [text]);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#ff3d4e"]}
        style={styles.gradient}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        <Text></Text>
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
          {name}({id})
        </Text>
        <TouchableOpacity onPress={categoryShare}>
          <Image
            source={require("../../assets/icons/paylas2.png")}
            resizeMode="contain"
            style={{
              width: 22,
              height: 22,
              // marginRight:15,
              tintColor: "#fff",
            }}
          />
        </TouchableOpacity>
      </LinearGradient>
      <View style={styles.header}>
        <View style={styles.headerbody1}>
          <TouchableOpacity
            style={styles.boxtwo}
            onPress={() => {
              navigation.navigate("Ara");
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
            <TextInput
              style={styles.input}
              placeholder="Ürün,Kategori veya Mağaza ara"
              autoCapitalize="characters"
              placeholderTextColor={"grey"}
              numberOfLines={1}
              onChangeText={(text) => setText(text)}
              value={text}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.headerbody2}>
          <TouchableOpacity
            onPress={() => setModalFiltre(true)}
            style={styles.icongroup}
          >
            <Image
              source={require("../../assets/icons/filter.png")}
              resizeMode="contain"
              style={{
                width: 17,
                height: 17,
                marginRight: 5,
              }}
            />
            <Text style={styles.icontext}>Hızlı Filitre</Text>
          </TouchableOpacity>
          <View
            style={{
              borderWidth: 1,
              width: 1,
              height: "70%",
              borderColor: "lightgrey",
            }}
          />
          <TouchableOpacity
            onPress={() => setModalKampanya(true)}
            style={styles.icongroup}
          >
            <Image
              source={require("../../assets/icons/sirala.png")}
              resizeMode="contain"
              style={{
                width: 17,
                height: 17,
                marginRight: 5,
              }}
            />
            <Text style={styles.icontext}>Kampanyalılar</Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* kampayalar modal */}
      <Modal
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
      </Modal>

      {/* filtre modal */}
      <Modal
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
                      <SelectMultiple
                        rowStyle={{ padding: 5, borderBottomWidth: 0 }}
                        items={altkategoridata}
                        selectedItems={altkategorifilter}
                        onSelectionsChange={(item) =>
                          setAltkategorifilter(item)
                        }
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
                      selectedItems={filtremarka}
                      onSelectionsChange={(item) => setModalFiltre(item)}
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
                      selectedItems={fiyataraligifilter}
                      onSelectionsChange={(item) => setFiyataraligifilter(item)}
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
                      selectedItems={saticifilter}
                      onSelectionsChange={(item) => setSaticifilter(item)}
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
                      selectedItems={yildizfilter}
                      onSelectionsChange={(item) => setYildizfilter(item)}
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
      </Modal>
      {products ? (
        <View style={styles.body}>
          <View style={styles.ickategori}>
            <TouchableOpacity onPress={handlePrevButton}>
              <Image
                source={require("../../assets/icons/back.png")}
                resizeMode="contain"
                style={{
                  width: 25,
                  height: 25,
                  marginRight: 5,
                }}
              />
            </TouchableOpacity>
            <ScrollView
              pagingEnabled={false}
              horizontal
              ref={scrollViewRef}
              showsHorizontalScrollIndicator={false}
            >
              {categories.map((category, index) => (
                <TouchableOpacity
                  onPress={() => filtered(category.category_id, 1)}
                  key={index}
                  style={styles.ickategoricard}
                >
                  <Text style={{ color: "#333333", fontSize: 14 }}>
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity onPress={handleNextButton}>
              <Image
                source={require("../../assets/icons/next.png")}
                resizeMode="contain"
                style={{
                  width: 25,
                  height: 25,
                  marginLeft: 5,
                }}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.productBody}>
            <FlatList
              data={products}
              renderItem={renderItem}
              keyExtractor={(item) => item.product_id.toString()}
              ListFooterComponent={renderFooter}
              onEndReachedThreshold={0.5}
              // onEndReached={fetchMoreProducts}
              numColumns={2}
            />
          </View>
        </View>
      ) : (
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            backgroundColor: "#fff",
          }}
        >
          <Image
            source={require("../../assets/animated/loading.gif")}
            style={{ width: 150, height: 150 }}
          />
        </View>
      )}
      {showMessage && (
        <View
          style={{
            flex: 1,
            position: "absolute",
            bottom: 15,
            backgroundColor: "#fff",
            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 3,
            },
            shadowOpacity: 0.27,
            shadowRadius: 4.65,

            elevation: 6,
            alignSelf: "center",
            // width: "100%",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            padding: 10,
            borderRadius: 10,
            zIndex: 1,
          }}
        >
          <Image
            source={require("../../assets/icons/okey.png")}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
              marginRight: 5,
            }}
          />
          <Text style={{ color: "#333333", fontSize: 14 }}>
            Sepetiniz başarıyla güncellendi
          </Text>
        </View>
      )}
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
    padding: 15,
  },

  header: {
    width: "100%",
    height: 120,
  },
  headerbody1: {
    width: "100%",
    flexDirection: "row",
    height: "60%",
    alignItems: "center",
    justifyContent: "center",
    padding: 5,
  },
  boxtwo: {
    backgroundColor: "#fff",
    padding: 5,
    margin: 10,
    borderRadius: 10,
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
    height: 40,
  },
  input: {
    width: "90%",
    fontSize: 16,
    height: "100%",
    padding: 0,
  },
  headerbody2: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    height: "40%",
    width: "90%",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    backgroundColor: "#fff",
    alignSelf: "center",
    borderRadius: 5,
  },
  icongroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  icontext: {
    color: "#5b5b5b",
    fontSize: 14,
    fontWeight: "600",
  },
  body: {
    flex: 1,
  },
  ickategori: {
    marginTop: 20,
    width: "100%",
    height: 70,
    backgroundColor: "#fff",
    padding: 10,
    alignItems: "center",
    justifyContent: "space-around",
    flexDirection: "row",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
  },
  box: {
    borderColor: "lightgrey",
    alignItems: "center",
    justifyContent: "center",
    padding: 5,
  },
  ickategoricard: {
    // width: 150,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "lightgrey",
    borderRadius: 10,
    marginRight: 10,
    padding: 5,
  },
  productBody: {
    width: "100%",
    height: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    marginBottom: 100,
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
    borderRadius: 10,
  },
  productname: {
    marginBottom: 20,
    marginLeft: 10,
    color: "#333333",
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

export default CategoryDetail;
