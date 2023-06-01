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
  ImageBackground,
  Alert,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { Dropdown } from "react-native-element-dropdown";
import Swiper from "react-native-swiper";
import { AuthContext } from "../../context/AuthContext";

const leftdata = [
  { label: "Siparişiniz Alındı", value: "20" },
  { label: "Hazırlanıyor", value: "2" },
  { label: "Kargoya Verildi", value: "3" },
  { label: "Tamamlandı", value: "5" },
  { label: "İptal edildi ", value: "7" },
];

const rightdata = [
  { label: "Kullanıldı", value: "0" },
  { label: "Kullanılmadı", value: "1" },
  { label: "Bekliyor", value: "2" },
  { label: "Geri Alındı", value: "3" },
];

const Card = ({
  data,
  setAltmodal,
  setSelectedCardIds,
  isSelected,
  selectedCardIds,
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const handlePress = () => {
    setIsPressed(!isPressed);
    if (isSelected) {
      setSelectedCardIds(
        selectedCardIds.filter((id) => id !== data.order_product_id)
      );
    } else {
      setSelectedCardIds([...selectedCardIds, data.order_product_id]);
    }

    // Diğer işlemler...
  };
  const secondpress = () => {
    setIsPressed(false);
  };
  return (
    <Pressable
      style={[
        styles.newcard,
        { backgroundColor: isPressed ? "#E8F8FF" : "#fff" },
      ]}
      onPress={() => (data?.point_status !== 0 ? handlePress() : secondpress())}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          flex: 1,
        }}
      >
        <View style={{ width: "35%" }}>
          <Text style={styles.leftcardtext}>Sipariş No</Text>
          <Text style={styles.leftcardtext}>Sipariş Tar.</Text>
          <Text style={styles.leftcardtext}>Sipariş Drumu</Text>
          <Text style={styles.leftcardtext}>Sipariş Tutarı</Text>
          <Text style={styles.leftcardtext}>Durumu</Text>
        </View>
        <View>
          <Text style={styles.rightcardtext}>: {data.order_product_id}</Text>
          <Text style={styles.rightcardtext}>: {data.createdat}</Text>
          <TouchableOpacity onPress={() => setAltmodal(false)}>
            <Text style={styles.durumcardtext}>: {data.order_status_name}</Text>
          </TouchableOpacity>

          <Text style={styles.rightcardtext}>
            : {data.order_product_price} ₺
          </Text>
          <Text
            style={
              data?.point_status !== 0
                ? styles.rightcardtext
                : styles.kullanilantext
            }
          >
            : {data.point_status_name}
          </Text>
        </View>
      </View>
      <View
        style={{
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          resizeMode="stretch"
          style={{
            width: 50,
            height: 50,
          }}
          source={require("../../assets/icons/musteripaneli/harcakazan.png")}
        />
        <Text
          style={{
            color: "#333333",
            fontSize: 14,
            fontWeight: "bold",
          }}
        >
          {data.point}
        </Text>
      </View>
    </Pressable>
  );
};

const HarcaKazanScreen = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalItem, setModalitem] = useState(null);
  const [puanmodal, setPuanModal] = useState(false);
  const [tlmodal, setTlModal] = useState(false);
  const [page, setPage] = useState(0);
  const [leftfilter, setLeftfilter] = useState("");
  const [rightfilter, setRightfilter] = useState("");
  const [dokunModal, setDokunmodal] = useState(true);
  const [altModal, setAltmodal] = useState(false);
  const [altfiltre, setAltfiltre] = useState(2);
  const [selectedCardIds, setSelectedCardIds] = useState([]);
  const [harcakazan, setHarcakazan] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const { userInfo } = useContext(AuthContext);
  // const customer_id = 3356;
  const customer_id = userInfo?.customer_id;
  // harcakazanı apiden çekiyorum
  const getHarcakazan = async () => {
    try {
      setIsloading(true);
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/userpoint/${customer_id}`,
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
      setHarcakazan(result);
      setIsloading(false);
    } catch (error) {
      console.log("getHarcakazan " + error);
      setIsloading(false);
    }
  };
  useEffect(() => {
    getHarcakazan();
  }, []);

  let toplamPuan = 0;

  if (harcakazan.orderPoints) {
    toplamPuan = harcakazan?.orderPoints.reduce((acc, curr) => {
      const pointAsNumber = Number(curr.point);
      return acc + (isNaN(pointAsNumber) ? 0 : pointAsNumber);
    }, 0);

    if (isNaN(toplamPuan)) {
      console.log("Hata: Geçersiz puan değeri var.");
    }
  } else {
    console.log("Hata: 'orderPoints' dizi tanımlı değil.");
  }

  function convertPoints() {
    const postData = {
      customer_id: 3356,
      point: 50, //toplamPuan,
    };

    fetch("http://193.31.116.20/userpoint/convertpoints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(postData),
    })
      .then((response) => {
        console.log(`REQUEST: ${JSON.stringify(postData)}`);
        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log(`RESPONSE: ${JSON.stringify(data)}`);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  // burada pointlere karşılık gelen Tl değerlerini yazıp toplam Tl değerini hesaplayacağım
  const pointToTL = {
    10: 1,
    20: 2,
    30: 3,
    40: 4,
    50: 5,
    100: 10,
    200: 20,
    300: 30,
    400: 40,
    500: 50,
    1000: 150,
    2.0: 250,
    3000: 350,
    4000: 450,
    5000: 550,
    7500: 650,
    10000: 750,
    15000: 1500,
  };

  const [harcakazanTL, setHarcakazanTL] = useState([]);
  useEffect(() => {
    if (harcakazan.orderPoints) {
      const harcakazanTLArray = harcakazan.orderPoints
        .filter((item) => item.point !== "0")
        .map((item) => {
          const point = parseInt(item.point);
          return pointToTL[point];
        });
      setHarcakazanTL(harcakazanTLArray);
      // console.log(harcakazanTLArray);
    }
  }, [harcakazan]);

  // toplam tlyi bulmak için
  const sumArray = (arr) => {
    return arr.reduce((acc, curr) => {
      if (typeof curr === "number" && !isNaN(curr)) {
        return acc + curr;
      } else {
        return acc;
      }
    }, 0);
  };
  const totalTL = sumArray(harcakazanTL);

  const setPuan = async () => {
    if (selectedCardIds[0] !== undefined) {
      try {
        const response = await fetch(
          `https://webv1.yapisepeti.com.tr/userpoint/convertpoints`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              customer_id: customer_id,
              order_product_ids: selectedCardIds,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        if (result.error === false) {
          getHarcakazan();
          setModalVisible(true);
          setModalitem(result.coupon_info);
        } else {
          Alert.alert("Yapı Sepeti", "Puanlar dönüştürülemedi.!");
        }
      } catch (error) {
        console.log("getHarcakazan " + error);
        Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
      }
    } else {
      Alert.alert("Yapı Sepeti", "Lütfen Puan Kartı Seçiniz");
    }
  };

  const handleFilter = (left, right) => {
    const filtered = harcakazan?.orderPoints.filter((item) => {
      const leftinfo = left;
      const rightinfo = right;
      const forleft = item.order_status;
      const forright = item.point_status;
      return forleft == leftinfo || forright == rightinfo;
    });
    setFiltered(filtered);
    console.log(filtered);
  };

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
          Harca Kazan
        </Text>
        <Text></Text>
      </LinearGradient>

      <View style={styles.butongroup}>
        <ScrollView
          pagingEnabled={false}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <TouchableOpacity
            onPress={() => setPage(0)}
            style={page === 0 ? styles.cizgiview : styles.cizgisizview}
          >
            <Text style={page === 0 ? styles.cizgitext : styles.cizgisiztext}>
              Puanlarım
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setPage(1)}
            style={page === 1 ? styles.cizgiview : styles.cizgisizview}
          >
            <Text style={page === 1 ? styles.cizgitext : styles.cizgisiztext}>
              Harca Kazan Tablosu
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setPage(2)}
            style={page === 2 ? styles.cizgiview : styles.cizgisizview}
          >
            <Text style={page === 2 ? styles.cizgitext : styles.cizgisiztext}>
              Puan-TL Tablosu
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setPage(3)}
            style={page === 3 ? styles.cizgiview : styles.cizgisizview}
          >
            <Text style={page === 2 ? styles.cizgitext : styles.cizgisiztext}>
              Nasıl Kazanırım?
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setPage(4)}
            style={page === 4 ? styles.cizgiview : styles.cizgisizview}
          >
            <Text style={page === 4 ? styles.cizgitext : styles.cizgisiztext}>
              Nasıl Kullanırım?
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <ScrollView style={styles.body}>
        {page === 0 &&
          (!isLoading ? (
            harcakazan?.orderPoints ? (
              harcakazan?.orderPoints[0] !== undefined ? (
                <View style={{ padding: 10, marginBottom: 50 }}>
                  <View style={styles.headercard}>
                    <View style={styles.dairecontainer}>
                      <LinearGradient
                        colors={["#fda13d", "#ff3d4e"]}
                        style={styles.dairegradient}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                      >
                        <View style={styles.daireici}>
                          <Image
                            resizeMode="stretch"
                            style={{
                              width: 50,
                              height: 50,
                            }}
                            source={require("../../assets/icons/musteripaneli/harcakazan.png")}
                          />
                          <Text
                            style={{
                              color: "#333333",
                              fontSize: 16,
                              fontWeight: "bold",
                            }}
                          >
                            {toplamPuan}
                          </Text>
                        </View>
                      </LinearGradient>
                      <Text
                        style={{
                          color: "#333333",
                          fontSize: 14,
                          fontWeight: "bold",
                          marginTop: 10,
                        }}
                      >
                        Toplam
                      </Text>
                    </View>
                    <View style={styles.dairecontainer}>
                      <LinearGradient
                        colors={["#fda13d", "#ff3d4e"]}
                        style={styles.dairegradient}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                      >
                        <View style={styles.daireici}>
                          <Image
                            resizeMode="stretch"
                            style={{
                              width: 50,
                              height: 50,
                            }}
                            source={require("../../assets/icons/musteripaneli/harcakazan.png")}
                          />
                          <Text
                            style={{
                              color: "#333333",
                              fontSize: 16,
                              fontWeight: "bold",
                            }}
                          >
                            {toplamPuan - harcakazan?.userPoint}
                          </Text>
                        </View>
                      </LinearGradient>
                      <Text
                        style={{
                          color: "#333333",
                          fontSize: 14,
                          fontWeight: "bold",
                          marginTop: 10,
                        }}
                      >
                        Kullanılan
                      </Text>
                    </View>
                    <View style={styles.dairecontainer}>
                      <LinearGradient
                        colors={["#fda13d", "#ff3d4e"]}
                        style={styles.dairegradient}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                      >
                        <View style={styles.daireici}>
                          <Image
                            resizeMode="stretch"
                            style={{
                              width: 50,
                              height: 50,
                            }}
                            source={require("../../assets/icons/musteripaneli/harcakazan.png")}
                          />
                          <Text
                            style={{
                              color: "#333333",
                              fontSize: 16,
                              fontWeight: "bold",
                            }}
                          >
                            {harcakazan?.userPoint}
                          </Text>
                        </View>
                      </LinearGradient>
                      <Text
                        style={{
                          color: "#333333",
                          fontSize: 14,
                          fontWeight: "bold",
                          marginTop: 10,
                        }}
                      >
                        Kullanılmayan
                      </Text>
                    </View>
                  </View>
                  <View style={styles.filtrecontainer}>
                    <Dropdown
                      style={styles.dropdown}
                      data={leftdata}
                      search={false}
                      // maxHeight={200}
                      labelField="label"
                      valueField="value"
                      placeholder="Sipairş Durumu"
                      onChange={(item) =>
                        setLeftfilter(item.value) ||
                        handleFilter(item.value, rightfilter)
                      }
                      value={leftfilter}
                      selectedTextProps={{
                        style: {
                          fontSize: 12,
                          color: "#333333",
                        },
                      }}
                      selectedTextStyle={{
                        fontSize: 14,
                        color: "#333333",
                      }}
                      itemTextStyle={{
                        color: "#333333",
                        fontSize: 14,
                      }}
                    />
                    <Dropdown
                      style={styles.dropdown}
                      data={rightdata}
                      search={false}
                      // maxHeight={200}
                      labelField="label"
                      valueField="value"
                      placeholder="Kullanım Durumu"
                      onChange={(item) =>
                        setRightfilter(item.value) ||
                        handleFilter(leftfilter, item.value)
                      }
                      value={rightfilter}
                      selectedTextProps={{
                        style: {
                          fontSize: 12,
                          color: "#333333",
                        },
                      }}
                      selectedTextStyle={{
                        fontSize: 14,
                        color: "#333333",
                      }}
                      itemTextStyle={{
                        color: "#333333",
                        fontSize: 14,
                      }}
                    />
                  </View>
                  <View
                    style={{
                      marginTop: 10,
                      width: "99%",
                      alignSelf: "center",
                    }}
                  >
                    <LinearGradient
                      colors={["#FF2EE1", "#CE2EC6"]}
                      style={styles.buttongradient}
                      start={{ x: 0, y: 0.5 }}
                      end={{ x: 1, y: 0.5 }}
                    >
                      <TouchableOpacity onPress={() => setPuan()}>
                        <Text style={styles.btntext}>Kupon Oluştur</Text>
                      </TouchableOpacity>
                    </LinearGradient>
                  </View>
                  {filtered[0] !== undefined
                    ? filtered?.map((item, index) => (
                        <Card
                          key={index}
                          data={item}
                          setAltmodal={setAltmodal}
                          setSelectedCardIds={setSelectedCardIds}
                          selectedCardIds={selectedCardIds}
                          isSelected={selectedCardIds.includes(
                            item.order_product_id
                          )}
                        />
                      ))
                    : harcakazan?.orderPoints?.map((item, index) => (
                        <Card
                          key={index}
                          data={item}
                          setAltmodal={setAltmodal}
                          setSelectedCardIds={setSelectedCardIds}
                          selectedCardIds={selectedCardIds}
                          isSelected={selectedCardIds.includes(
                            item.order_product_id
                          )}
                        />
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
              )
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
            )
          ) : (
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                flex: 1,
              }}
            >
              <Image
                source={require("../../assets/animated/loading.gif")}
                style={{ width: 120, height: 120 }}
              />
            </View>
          ))}
        {page === 1 && (
          <View style={{ padding: 10, marginBottom: 50 }}>
            <SafeAreaView style={styles.centeredViewpuan}>
              <View style={styles.modalView}>
                <ScrollView>
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      50,00₺ - 100,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        10
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      100,01₺ - 200,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        20
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      200,01₺ - 300,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        30
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      300,01 ₺ - 400,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        40
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      400,01₺ - 500,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        50
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      500,01₺ - 1000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        100
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      1000,01₺ - 2000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        200
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      2000,01₺ - 3000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        300
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      3000,01₺ - 4000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        400
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      4000,01₺ - 5000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        500
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      5000,01₺ - 10.000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        1.000
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      10.000,01₺ - 20,000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        2.000
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      20.000,01₺ - 30.000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        3.000
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      30.000,01₺ - 40.000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        4.000
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      40.000,01₺ - 50.000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        5.000
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      50.000,01₺ - 75.000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        7.500
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      75.000,01₺ - 100.000,00₺
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        10.000
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      100.000,01₺ ve Üzeri
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        15.000
                      </Text>
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginLeft: 15,
                        }}
                      />
                    </View>
                  </View>
                </ScrollView>
              </View>
            </SafeAreaView>
          </View>
        )}
        {page === 2 && (
          <View style={{ padding: 10, marginBottom: 50 }}>
            <SafeAreaView style={styles.centeredViewpuan}>
              <View style={styles.modalView}>
                <ScrollView>
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        10
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      1,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        20
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      2,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        30
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      3,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        40
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      4,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        50
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      5,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        100
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      10,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        200
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      20,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        300
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      30,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        400
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      40,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        500
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      50,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        1.000
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      150,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        2.000
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      250,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        3.000
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      350,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        4.000
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      450,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        5.000
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      550,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        7.500
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      650,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        10.000
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      750,00₺
                    </Text>
                  </View>
                  <View style={styles.cizgi} />
                  <View style={styles.infogroup}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={require("../../assets/icons/account/gold.png")}
                        resizeMode="center"
                        style={{
                          width: 50,
                          height: 50,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 18,
                          color: "#252525",
                          fontWeight: "700",
                        }}
                      >
                        15.000
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#252525",
                        fontWeight: "600",
                      }}
                    >
                      1500,00₺
                    </Text>
                  </View>
                </ScrollView>
              </View>
            </SafeAreaView>
          </View>
        )}
        {page === 3 && (
          <View style={{ padding: 10, marginBottom: 50 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Yapı Sepeti’nde yapmış olduğunuz her harcama için puan
                kazanmanıza olanak sağlayan bir sistemdir.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Puan her siparişiniz için ayrı ayrı hesaplanarak hesabınıza
                tanımlanır.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Kupon kullanarak oluşturduğunuz siparişlerden de tekrar puan
                kazanmaya devam edebilirsiniz.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Sipariş toplamına karşılık gelen puanlara,{" "}
                <Text style={{ fontWeight: "bold" }}>Harca Kazan</Text>{" "}
                tablosundan ulaşabilirsiniz.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Siparişiniz Alındı , Hazırlanıyor veya Kargo Sürecinde olan
                siparişlerinizden kazandığınız puanlar{" "}
                <Text style={{ fontWeight: "bold" }}> “Bekliyor” </Text>{" "}
                durumundadır ve kupona dönüştüremezsiniz.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Puanlarınızı kullanabilmeniz için siparişinizin teslim
                tarihinden itibaren 14 günlük iade süresinin dolmuş olması ve
                “Tamamlandı” durumuna gelmiş olması gerekir.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Siparişiniz <Text style={{ fontWeight: "bold" }}> iptal </Text>{" "}
                veya <Text style={{ fontWeight: "bold" }}> iade </Text> edişmiş
                ise kazandığınız puanlar hesabınızdan{" "}
                <Text style={{ fontWeight: "bold" }}> geri alınır. </Text>
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Bir defa Kupona dönüştürdüğünüz puanlarınızı ikinci defa
                kullanamazsınız.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Kupona dönüştürdüğünüz puanlarınızı{" "}
                <Text style={{ fontWeight: "bold" }}>“Kullanıldı”</Text>{" "}
                durumuna göre,dönüştürmediğiniz puanlarınızı{" "}
                <Text style={{ fontWeight: "bold" }}>“Kullanılmadı”</Text>{" "}
                durumuna göre filitreleyebilirsiniz.
              </Text>
            </View>
          </View>
        )}
        {page === 4 && (
          <View style={{ padding: 15, marginBottom: 50 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Öncelikle{" "}
                <Text style={{ fontWeight: "bold" }}>“Kullanılmadı”</Text> ve
                <Text style={{ fontWeight: "bold" }}>“Tamamlandı”</Text>{" "}
                durumundaki puanlarınızı filitreleyin ve listenin baş kısmında
                bulunan{" "}
                <Image
                  source={require("../../assets/icons/checkbox.png")}
                  style={{ width: 20, height: 20, tintColor: "grey" }}
                  resizeMode="stretch"
                />{" "}
                kutucuğa tıklayarak seçin.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Seçtiğiniz puanları kupona dönüştürmek için{" "}
                <Text style={{ fontWeight: "bold" }}>“Kupon Oluştur”</Text>
                butonuna tıklayın.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Oluşturduğunuz indirim kuponu hesabınıza tanımlanacaktır.
                Dönüştürdüğünüz kuponlarınıza{" "}
                <Text style={{ fontWeight: "bold" }}>“Kuponlarım”</Text>{" "}
                alanında{" "}
                <Text style={{ fontWeight: "bold" }}>
                  “Harca Kazan Kuponları”
                </Text>{" "}
                başlığı altında görüntüleyebilirsiniz.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Kuponlarınızı{" "}
                <Text style={{ fontWeight: "bold" }}>“Sepetim”</Text>{" "}
                sayfasındayken
                <Text style={{ fontWeight: "bold" }}>“Kupon Kullan”</Text>{" "}
                butonuna tıklayarak,kupon listenizden seçebilir ve
                kullanabilirsiniz.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Image
                source={require("../../assets/icons/nokta.webp")}
                style={{
                  width: 10,
                  height: 10,
                  tintColor: "lightgrey",
                  marginTop: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: "#333333",
                  fontWeight: "500",
                  marginLeft: 5,
                  lineHeight: 24,
                }}
              >
                Kuponlarınızı oluşturulma tarihinden itibaren geçerli olmak
                üzere 90 Gün içerisinde kullanabilirsiniz.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.firstmodalView}>
            {/* <Image
              source={require('../../assets/icons/account/modalgold.png')}
              resizeMode="center"
              style={{
                width: 150,
                height: 150,
                marginBottom: 20,
              }}
            /> */}
            <View style={{ width: 200, height: 200 }}>
              <ImageBackground
                source={require("../../assets/icons/account/Puan-Pop-Up.png")}
                resizeMode="center"
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <View
                  style={{ justifyContent: "center", alignItems: "center" }}
                >
                  <Text
                    style={{
                      width: 50,
                      height: 18,
                      fontWeight: "bold",
                      // marginBottom: 20,
                      textAlign: "center",
                      marginLeft: -5,
                      color: "black",
                    }}
                  >
                    {modalItem?.value}
                  </Text>
                  <Text
                    style={{
                      width: 40,
                      height: 15,
                      fontWeight: "bold",
                      // marginBottom: 20,
                      textAlign: "center",
                      marginLeft: -5,
                      color: "black",
                      fontSize: 10,
                    }}
                  >
                    Puan
                  </Text>
                </View>
              </ImageBackground>
            </View>

            <Text>
              <Text style={styles.modalText}>{modalItem?.value},00₺ </Text> lik
              indirim kuponunuz hesabınıza tanımlanacaktır.Kuponunuzu
              “Kupanlarım” sayfasından görüntüleyebilirsinz.
            </Text>
            <Text style={[styles.modalText, { marginTop: 20 }]}>
              Mutlu alışverişler dileriz.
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
                style={[styles.buttongradient, { marginRight: 10 }]}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
              >
                <Pressable onPress={() => setModalVisible(!modalVisible)}>
                  <Text
                    style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}
                  >
                    Kapat
                  </Text>
                </Pressable>
              </LinearGradient>
              {/* <LinearGradient
                colors={["#2fac66", "#009640"]}
                style={styles.buttongradient}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
              >
                <TouchableOpacity
                  onPress={() => {
                    setModalVisible(!modalVisible);
                    // convertPoints();
                    setPuan()
                  }}
                >
                  <Text
                    style={{ fontSize: 18, color: "#fff", fontWeight: "600" }}
                  >
                    Onayla
                  </Text>
                </TouchableOpacity>
              </LinearGradient> */}
            </View>
          </View>
        </View>
      </Modal>

      {/* dokun modalı */}
      {harcakazan &&
        harcakazan?.orderPoints &&
        harcakazan?.orderPoints[0] !== undefined && (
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
        )}
      {/* alt filtre modalı */}
      <Modal
        animationType="fade"
        transparent={true}
        onBackdropPress={() => setAltmodal(false)}
        visible={altModal}
        onRequestClose={() => {
          setAltmodal(!altModal);
        }}
      >
        <View
          // onPress={() => setAltmodal(!altModal)}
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
                marginBottom: 10,
                borderRadius: 50,
              }}
            />
            <View
              style={{
                height: 150,
                width: "94%",
                justifyContent: "center",
                alignSelf: "center",
                borderRadius: 8,
                marginTop: 15,
              }}
            >
              <ScrollView>
                <TouchableOpacity
                  style={altfiltre === 0 ? styles.slide : styles.secondslide}
                  onPress={() => setAltmodal(!altModal) || setAltfiltre(0)}
                >
                  <Text
                    style={
                      altfiltre === 0 ? styles.alttext : styles.secondalttext
                    }
                  >
                    Siparişiniz Alındı
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setAltmodal(!altModal) || setAltfiltre(1)}
                  style={altfiltre === 1 ? styles.slide : styles.secondslide}
                >
                  <Text
                    style={
                      altfiltre === 1 ? styles.alttext : styles.secondalttext
                    }
                  >
                    Hazırlanıyor
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setAltmodal(!altModal) || setAltfiltre(2)}
                  style={altfiltre === 2 ? styles.slide : styles.secondslide}
                >
                  <Text
                    style={
                      altfiltre === 2 ? styles.alttext : styles.secondalttext
                    }
                  >
                    Teslim Edildi
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setAltmodal(!altModal) || setAltfiltre(3)}
                  style={altfiltre === 3 ? styles.slide : styles.secondslide}
                >
                  <Text
                    style={
                      altfiltre === 3 ? styles.alttext : styles.secondalttext
                    }
                  >
                    İade Edildi
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setAltmodal(!altModal) || setAltfiltre(4)}
                  style={altfiltre === 4 ? styles.slide : styles.secondslide}
                >
                  <Text
                    style={
                      altfiltre === 4 ? styles.alttext : styles.secondalttext
                    }
                  >
                    İptal Edilenler
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setAltmodal(!altModal) || setAltfiltre(5)}
                  style={altfiltre === 5 ? styles.slide : styles.secondslide}
                >
                  <Text
                    style={
                      altfiltre === 5 ? styles.alttext : styles.secondalttext
                    }
                  >
                    Tümü
                  </Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>
        </View>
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

  butongroup: {
    // margin: 10,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  body: {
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
    margin: 15,
  },

  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },
  centeredViewpuan: {
    flex: 1,
    backgroundColor: "#fff",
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
  modalView: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 10,
    width: "100%",
    marginBottom: 20,
    flex: 1,
  },

  buttonClose: {
    backgroundColor: "#2196F3",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
    fontWeight: "700",
  },
  infogroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cizgi: {
    borderWidth: 1,
    borderColor: "lightgrey",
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
  cizgiview: {
    height: 40,
    borderBottomWidth: 2,
    borderColor: "#ff3d4e",
    // width: 140,
    alignItems: "center",
    justifyContent: "center",
  },
  cizgisizview: {
    // width: 140,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    height: 40,
  },
  cizgitext: {
    color: "#333333",
    fontSize: 12,
    fontWeight: "bold",
    // textAlign: "center",
  },
  cizgisiztext: {
    color: "#333333",
    fontSize: 12,
    fontWeight: "500",
    // textAlign: "center",
  },
  headercard: {
    width: "100%",
    minHeight: 150,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
    // margin: 5,
    padding: 10,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  dairecontainer: {
    margin: 5,
    width: "30%",
    alignItems: "center",
    justifyContent: "center",
  },
  dairegradient: {
    width: "100%",
    height: 105,
    borderRadius: 150,
    padding: 5,
  },
  daireici: {
    backgroundColor: "#fff",
    borderRadius: 100,
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  filtrecontainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginTop: 15,
  },
  dropdown: {
    height: 45,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 5,
    borderWidth: 1,
    borderColor: "lightgrey",
    width: "49%",
    fontSize: 12,
    marginRight: 5,
    marginLeft: 5,
  },
  buttongradient: {
    padding: 10,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 45,
  },
  btntext: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  newcard: {
    width: "100%",
    minHeight: 120,
    marginTop: 15,
    borderRadius: 15,
    borderColor: "#B3B3B3",
    borderWidth: 1,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftcardtext: {
    marginBottom: 5,
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
  },
  rightcardtext: {
    marginBottom: 5,
    fontSize: 14,
    fontWeight: "500",
    color: "#333333",
  },
  durumcardtext: {
    marginBottom: 5,
    fontSize: 14,
    fontWeight: "700",
    color: "#333333",
  },
  alttext: {
    // alignSelf: "center",
    fontSize: 16,
    color: "#333333",
    fontWeight: "bold",
    // textAlign: "center",
  },
  secondalttext: {
    fontSize: 14,
    color: "#333333",
  },
  slide: {
    // flex: 1,
    justifyContent: "center",
    // width: "100%",
    padding: 10,
    backgroundColor: "lightgrey",
    height: 40,
    width: "100%",
    marginBottom: 0,
    alignItems: "center",
    borderRadius: 10,
  },
  secondslide: {
    // flex: 1,
    justifyContent: "center",
    // width: "100%",
    padding: 0,
    height: 40,
    width: "100%",
    marginBottom: 0,
    alignItems: "center",
  },
  kullanilantext: {
    fontSize: 14,
    color: "red",
    fontWeight: "600",
  },
});

export default HarcaKazanScreen;
