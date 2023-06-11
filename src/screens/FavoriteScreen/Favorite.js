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
  ActivityIndicator,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import RadioButtonRN from "radio-buttons-react-native";
import SelectMultiple from "react-native-select-multiple";
import Modal from "react-native-modal";
import { AuthContext } from "../../context/AuthContext";
import Stars from "react-native-stars";

const Favorite = ({ navigation }) => {
  const [modalKampanya, setModalKampanya] = useState(false);
  const [modalFiltre, setModalFiltre] = useState(false);
  const [modalaltcategory, stModalaltcategory] = useState(false);
  const [modalmarka, setModalmarka] = useState(false);
  const [modalfiyataraligi, setModalfiyataraligi] = useState(false);
  const [modalsatici, setModalfSatici] = useState(false);
  const [modaldaegerlendirme, setModaldegerlendirme] = useState(false);
  const [onerilenproduct, setOnerilenproduct] = useState(null);
  const { userInfo } = useContext(AuthContext);
  const [favoriteproduct, setFavoriteproduct] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const [sepetLoading, setSepetloading] = useState(false);
  const [loadingid, setLoadingid] = useState("");

  const faovriteApi = async () => {
    try {
      setIsloading(true);
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/customer/wishlist/${
          userInfo ? userInfo?.customer_id : ""
        }`,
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
        setFavoriteproduct(result.products);
        setIsloading(false);
      } else {
        setFavoriteproduct([]);
        setIsloading(false);
      }
    } catch (error) {
      console.log("faovriteApi " + error);
      setIsloading(false);
    }
  };
  const önerilenApi = async () => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/product/getCustomerProducts?customer_id=${userInfo.customer_id}`,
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
      console.log(result);
      if (result) {
        setOnerilenproduct(result.products);
      } else {
        setOnerilenproduct([]);
      }
    } catch (error) {
      console.log("önerilenApi " + error);
    }
  };

  useEffect(() => {
    faovriteApi();
    önerilenApi();
  }, []);

  const altkategoridata = [
    {
      label: "Yedek Akü ve Şarj Cihazları",
    },
    {
      label: "Akülü Matkaplar",
    },
    {
      label: "Akülü Dekupaj",
    },
    {
      label: "Akülü Kırıcı ve Deliciler",
    },
    {
      label: "Akülü Daire Testere",
    },
    {
      label: "El Aletleri",
    },
  ];
  const marka = [
    {
      label: "Dewalt",
      value: "1",
    },
    {
      label: "Bosh",
      value: "2",
    },
    {
      label: "EinhSelpl",
      value: "3",
    },
    {
      label: "Makita",
      value: "4",
    },
    {
      label: "Stanley",
      value: "5",
    },
    {
      label: "AEG",
      value: "6",
    },
  ];
  const fiyataraligi = [
    {
      label: "200TL-500TL",
      value: "1",
    },
    {
      label: "500TL-1000TL",
      value: "2",
    },
    {
      label: "1000TL-1500TL",
      value: "3",
    },
    {
      label: "500TL-2000TL",
      value: "4",
    },
    {
      label: "2000TL-2500TL",
      value: "5",
    },
    {
      label: "2500TL - ve üzeri",
      value: "6",
    },
  ];

  const satici = [
    {
      label: "Çağ Ticaret",
      value: "Çağ Ticaret",
    },
    {
      label: "Alansanlı",
      value: "Alansanlı",
    },
    {
      label: "Tophan Makina",
      value: "Tophan Makina",
    },
    {
      label: "Çetin Ticaret",
      value: "Çetin Ticaret",
    },
    {
      label: "AEG Yapı",
      value: "AEG Yapı",
    },
    {
      label: "Şenel Yapı",
      value: "Şenel Yapı",
    },
  ];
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

  const addBasket = async (id) => {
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
      setLoadingid("");
      setSepetloading(false);
    } catch (error) {
      console.log("addBasket  " + error);
      setLoadingid("");
      setSepetloading(false);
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
        if (result) {
          faovriteApi();
          önerilenApi();
        }
      } catch (error) {
        console.log("addFavorite  " + error);
      }
    }
  };

  return (
    <SafeAreaView style={{ backgroundColor: "#fff", flex: 1 }}>
      {!isLoading ? (
        <>
          <LinearGradient
            colors={["#fda13d", "#ff3d4e"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ width: "100%", minHeight: "7%" }}
          >
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 16, color: "white" }}>
                Favorilerim {favoriteproduct && `(${favoriteproduct.count})`}
              </Text>
            </View>
          </LinearGradient>

          {favoriteproduct || onerilenproduct ? (
            <>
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
                  placeholder="Ürün,kategori veya mağaza ara"
                  autoCapitalize="characters"
                  placeholderTextColor={"grey"}
                  numberOfLines={1}
                />
              </View>

              <View style={styles.headerbody2}>
                <TouchableOpacity
                  style={styles.icongroup}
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
                <TouchableOpacity
                  style={styles.icongroup2}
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

              <Modal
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
                    <TouchableOpacity
                      onPress={() => setModalKampanya(!modalKampanya)}
                    >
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

              <Modal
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
                      <TouchableOpacity
                        onPress={() => setModalFiltre(!modalFiltre)}
                      >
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
                          <Text style={styles.modalkategoritext}>
                            Alt Kategoriler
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
                          onPress={() =>
                            setModalfiyataraligi(!modalfiyataraligi)
                          }
                          style={styles.modalbuttongroup}
                        >
                          <Text style={styles.modalkategoritext}>
                            Fiyat Aralığı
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
                          onPress={() =>
                            setModaldegerlendirme(!modaldaegerlendirme)
                          }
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
              </Modal>

              <ScrollView>
                {favoriteproduct || onerilenproduct ? (
                  <View style={styles.productBody}>
                    {favoriteproduct &&
                      favoriteproduct?.products?.map((item, index) => (
                        <TouchableOpacity
                          key={index}
                          onPress={() =>
                            navigation.navigate("Favorite", {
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
                                  style={[
                                    styles.starIcon,
                                    { tintColor: "#FFD700" },
                                  ]}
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
                              ({item.total_rating})
                            </Text>
                          </View>

                          <Text style={styles.price}>{item.price} TL</Text>
                          <TouchableOpacity
                            onPress={() => addBasket(item.product_id)}
                            style={styles.addBasket}
                          >
                            {sepetLoading && loadingid === item.product_id ? (
                              <ActivityIndicator size="small" color="#ff6000" />
                            ) : (
                              <Text style={{ color: "#333333", fontSize: 14 }}>
                                SEPETE EKLE
                              </Text>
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
                                width: 30,
                                height: 30,
                              }}
                            />
                          </TouchableOpacity>
                        </TouchableOpacity>
                      ))}
                    {onerilenproduct &&
                      onerilenproduct?.products?.map((item, index) => (
                        <TouchableOpacity
                          key={index}
                          onPress={() =>
                            navigation.navigate("Favorite", {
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
                                  style={[
                                    styles.starIcon,
                                    { tintColor: "#FFD700" },
                                  ]}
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
                              ({item.total_rating})
                            </Text>
                          </View>

                          <Text style={styles.price}>{item.price} TL</Text>
                          <TouchableOpacity
                            onPress={() => addBasket(item.product_id)}
                            style={styles.addBasket}
                          >
                            {sepetLoading && loadingid === item.product_id ? (
                              <ActivityIndicator size="small" color="#ff6000" />
                            ) : (
                              <Text style={{ color: "#333333", fontSize: 14 }}>
                                SEPETE EKLE
                              </Text>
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
                                width: 30,
                                height: 30,
                              }}
                            />
                          </TouchableOpacity>
                        </TouchableOpacity>
                      ))}
                  </View>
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
              </ScrollView>
            </>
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
        </>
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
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
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 10,
    marginBottom: 100,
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
  discount: {
    flexDirection: "row",
    marginTop: 10,
    marginLeft: 10,
  },
  firstDiscountext: {
    color: "darkgrey",
    marginRight: 10,
    color: "darkgrey",
    textDecorationLine: "line-through",
    fontSize: 16,
  },
  bottomarrow: {
    width: 10,
    height: 10,
    tintColor: "#008000",
  },
  secondDiscountext: {
    fontSize: 16,
    color: "#008000",
    fontWeight: "600",
  },
  price: {
    fontSize: 16,
    color: "#008000",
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
  },

  productcard: {
    width: "44%",
    height: 350,
    alignItems: "flex-start",
    justifyContent: "space-around",
    margin: 10,
    position: "relative",
  },
  productImage: {
    height: 150,
    width: "90%",
    margin: 10,
    marginBottom: 10,
  },
  price: {
    fontSize: 16,
    color: "#252525",
    fontWeight: "600",
    marginLeft: 10,
    marginTop: 20,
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

  star: {
    flexDirection: "row",
    marginLeft: 10,
  },
  favoritebuton: {
    position: "absolute",
    top: 0,
    right: 0,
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

export default Favorite;
