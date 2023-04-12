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
  ImageBackground,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

const HarcaKazanScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [puanmodal, setPuanModal] = useState(false);
  const [tlmodal, setTlModal] = useState(false);

  const [harcakazan, setHarcakazan] = useState([]);
  const customer_id = 3356;
  // harcakazanı apiden çekiyorum
  const getHarcakazan = async () => {
    try {
      const response = await fetch(
        `http://193.31.116.20/userpoint/${customer_id}`,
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
    } catch (error) {
      console.log("getHarcakazan " + error);
    }
  };

  useEffect(() => {
    getHarcakazan();
  }, []);

  useEffect(() => {
    console.log(harcakazan);
  }, [harcakazan]);

  // toplam puanı hesapladım
  let toplamPuan = 0;

  if (harcakazan.orderPoints) {
    toplamPuan = harcakazan.orderPoints.reduce((acc, curr) => {
      const pointAsNumber = Number(curr.point);
      return acc + (isNaN(pointAsNumber) ? 0 : pointAsNumber);
    }, 0);
  
    if (isNaN(toplamPuan)) {
      console.log("Hata: Geçersiz puan değeri var.");
    }
  } else {
    console.log("Hata: 'orderPoints' dizi tanımlı değil.");
  }
  
  console.log(toplamPuan);
  

  // puanları kupona dönüştüren post işlemi yapıyorum apiye
  // buradaki fetch işlemini de en son satıra aldım
  // function convertPoints() {
  //   const customer_id = 3356;
  //   // const toplamPuan = harcakazan.reduce((acc, curr) => {
  //   //   return acc + parseInt(curr.point);
  //   // }, 0);
  //   const toplamPuan = harcakazan.reduce((acc, curr) => {
  //     const pointAsNumber = Number(curr.point);
  //     return acc + (isNaN(pointAsNumber) ? 0 : pointAsNumber);
  //   }, 0);

  //   const postData = {
  //     customer_id: customer_id,
  //     point: toplamPuan,
  //   };

  //   fetch("http://193.31.116.20/userpoint/convertpoints", {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //     body: JSON.stringify(postData),
  //   })
  //     .then((response) => response.json())
  //     .then((data) => {
  //       console.log(data);
  //     })
  //     .catch((error) => {
  //       console.error(error);
  //     });
  // }

  function convertPoints() {
    const postData = {
      customer_id: 3356,
      point: 50 ,//toplamPuan,
    };

    fetch('http://193.31.116.20/userpoint/convertpoints', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(postData)
    })
    .then(response => {
      console.log(`REQUEST: ${JSON.stringify(postData)}`);
      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      console.log(`RESPONSE: ${JSON.stringify(data)}`);
    })
    .catch(error => {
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
    1000:150,
    2.000:250,
    3000:350,
    4000:450,
    5000:550,
    7500:650,
    10000:750,
    15000:1500,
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
      console.log(harcakazanTLArray)
    }
  }, [harcakazan]);
  console.log(harcakazanTL);

  // toplam tlyi bulmak için
  const sumArray = (arr) => {
    return arr.reduce((acc, curr) => {
      if (typeof curr === 'number' && !isNaN(curr)) {
        return acc + curr;
      } else {
        return acc;
      }
    }, 0);
  }
  const totalTL = sumArray(harcakazanTL);
console.log(totalTL);

  

  // const calculateTL = (points) => {
  //   return points.reduce((acc, curr) => acc + pointToTL[curr], 0);
  // };
  
  // const totalTL = harcakazan.orderPoints.reduce(
  //   (acc, curr) => acc + pointToTL[curr.point],
  //   0
  // );
  // console.log(totalTL);
  // burayı da en son yorum satırına aldım
  // const calculateTL = (points) => {
  //   return points.reduce((acc, curr) => acc + pointToTL[curr], 0);
  // };
  // const pointsArray = harcakazan.map((item) => parseInt(item.point));
  // const totalTL = calculateTL(pointsArray);
  // console.log(totalTL); // örneğin 16 çıktısı alınabilir

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#ff3d4e"]}
        style={styles.gradient}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
          Harca Kazan
        </Text>
      </LinearGradient>
      <View style={styles.butongroup}>
        <View>
          <Text style={styles.btntext}>
            Birikmiş Puan{""}
            <Text
              style={{ fontSize: 22, color: "#424242", fontWeight: "bold" }}
            >
              {harcakazan.userPoint}
            </Text>
          </Text>
        </View>
        <TouchableOpacity
          style={{
            borderWidth: 1,
            borderColor: "#ff6000",
            padding: 10,
            borderRadius: 5,
          }}
          onPress={() => {
            setModalVisible(true);
          }}
        >
          <Text style={[styles.btntext, { color: "#ff6000" }]}>
            Puanlarımı Kupona Çevir
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.headerbody2}>
        <TouchableOpacity
          onPress={() => setPuanModal(true)}
          style={styles.icongroup}
        >
          <Text style={styles.icontext}>Puan Tablosu</Text>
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
          onPress={() => setTlModal(true)}
          style={styles.icongroup}
        >
          <Text style={styles.icontext}>TL Tablosu</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.body}>
        {/* <View style={styles.card}>
          <View style={styles.info}>
            <Text style={styles.lefttext}>Sipariş No</Text>
            <Text style={styles.righttext}>: 22022154223</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.lefttext}>Sipariş Drumu </Text>
            <Text
              style={[styles.righttext, {fontWeight: 'bold', fontSize: 15}]}>
              : Siparişiniz Alındı
            </Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.lefttext}>Sipariş Tutarı</Text>
            <Text style={styles.righttext}>: 704,99₺</Text>
          </View>
        </View>
        <View
          style={[
            styles.card,
            {
              flexDirection: 'row',
              width: '100%',
              alignItems: 'center',
              justifyContent: 'space-between',
            },
          ]}>
          <View style={{flex: 1}}>
            <View style={styles.info}>
              <Text style={styles.lefttext}>Sipariş No</Text>
              <Text style={styles.righttext}>: 22022154223</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.lefttext}>Sipariş Drumu </Text>
              <Text
                style={[styles.righttext, {fontWeight: 'bold', fontSize: 15}]}>
                : Tamamlandı
              </Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.lefttext}>Sipariş Tutarı</Text>
              <Text style={styles.righttext}>: 704,99₺</Text>
            </View>
          </View>
          <View style={{marginRight: 10}}>
            <Image
              source={require('../../assets/icons/account/gold.png')}
              resizeMode="center"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.plus}>+100</Text>
          </View>
        </View>
        <View
          style={[
            styles.card,
            {
              flexDirection: 'row',
              width: '100%',
              alignItems: 'center',
              justifyContent: 'space-between',
            },
          ]}>
          <View style={{flex: 1}}>
            <View style={styles.info}>
              <Text style={styles.lefttext}>Sipariş No</Text>
              <Text style={styles.righttext}>: 22022154223</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.lefttext}>Sipariş Drumu </Text>
              <Text
                style={[styles.righttext, {fontWeight: 'bold', fontSize: 15}]}>
                : İptal Edildi
              </Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.lefttext}>Sipariş Tutarı</Text>
              <Text style={styles.righttext}>: 704,99₺</Text>
            </View>
          </View>
          <View style={{marginRight: 10}}>
            <Image
              source={require('../../assets/icons/account/gold.png')}
              resizeMode="center"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.plus}>-100</Text>
          </View>
        </View> */}

        {harcakazan.orderPoints && harcakazan.orderPoints.length > 0 ? (
          harcakazan.orderPoints.map((orderPoint, index) => (
            <View
              key={index}
              style={[
                styles.card,
                {
                  flexDirection: "row",
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "space-between",
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <View style={styles.info}>
                  <Text style={styles.lefttext}>Sipariş No</Text>
                  <Text style={styles.righttext}>: {orderPoint.order_id}</Text>
                </View>
                <View style={styles.info}>
                  <Text style={styles.lefttext}>Sipariş Durumu </Text>
                  <Text
                    style={[
                      styles.righttext,
                      { fontWeight: "bold", fontSize: 15 },
                    ]}
                  >
                    : {orderPoint.name}
                  </Text>
                </View>
                <View style={styles.info}>
                  <Text style={styles.lefttext}>Sipariş Tutarı</Text>
                  <Text style={styles.righttext}>: {orderPoint.total}₺</Text>
                </View>
              </View>
              <View style={{ marginRight: 10 }}>
                <Image
                  source={require("../../assets/icons/account/gold.png")}
                  resizeMode="center"
                  style={{
                    width: 50,
                    height: 50,
                  }}
                />
                <Text style={styles.plus}>+{orderPoint.point}</Text>
              </View>
            </View>
          ))
        ) : (
          <Text></Text>
        )}

       
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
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
                   {toplamPuan}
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
              <Text style={styles.modalText}>{totalTL},00₺ </Text> lik indirim
              kuponunuz hesabınıza tanımlanacaktır.Kuponunuzu “Kupanlarım”
              sayfasından görüntüleyebilirsinz.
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
                style={styles.buttongradient}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
              >
                <Pressable onPress={() => setModalVisible(!modalVisible)}>
                  <Text
                    style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}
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
                    setModalVisible(!modalVisible);
                    convertPoints();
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
      </Modal>
      <Modal
        animationType="slide"
        transparent={true}
        visible={puanmodal}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setPuanModal(!puanmodal);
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
              Harcama Puan Tablosu
            </Text>
          </LinearGradient>
          <View style={styles.modalView}>
            <ScrollView>
              <View style={styles.infogroup}>
                <Text
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
                  style={{ fontSize: 14, color: "#252525", fontWeight: "600" }}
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
              <View style={styles.cizgi} />
            </ScrollView>
            <LinearGradient
              colors={["#fda13d", "#ff3d4e"]}
              style={styles.buttongradient}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
            >
              <Pressable onPress={() => setPuanModal(!puanmodal)}>
                <Text
                  style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}
                >
                  Kapat
                </Text>
              </Pressable>
            </LinearGradient>
          </View>
        </SafeAreaView>
      </Modal>
      <Modal
        animationType="slide"
        transparent={true}
        visible={tlmodal}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setTlModal(!tlmodal);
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
              Puan-TL Tablosu
            </Text>
          </LinearGradient>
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
              <View style={styles.cizgi} />
            </ScrollView>
            <LinearGradient
              colors={["#fda13d", "#ff3d4e"]}
              style={styles.buttongradient}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
            >
              <Pressable onPress={() => setTlModal(!tlmodal)}>
                <Text
                  style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}
                >
                  Kapat
                </Text>
              </Pressable>
            </LinearGradient>
          </View>
        </SafeAreaView>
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
    justifyContent: "center",
    padding: 15,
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
    shadowRadius: 5.22,
    elevation: 3,
    backgroundColor: "#fff",
    alignSelf: "center",
    borderRadius: 5,
    height: 50,
    marginTop: 15,
  },
  icongroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  icontext: {
    color: "#424242",
    fontSize: 14,
    fontWeight: "700",
  },
  butongroup: {
    margin: 15,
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
    borderRadius: 5,
    elevation: 8,
  },
  body: {
    flex: 1,
    padding: 15,
  },
  card: {
    width: "100%",
    height: 90,
    borderWidth: 1,
    padding: 5,
    borderColor: "lightgrey",
    borderRadius: 5,
    //  flexDirection: 'row',
    alignItems: "flex-start",
    justifyContent: "center",
    marginBottom: 10,
  },
  lefttext: {
    width: "35%",
    color: "#424242",
    fontWeight: "bold",
    fontSize: 14,
  },
  righttext: { width: "65%", color: "#424242", fontSize: 14 },
  info: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 5,
  },
  plus: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#252525",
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
});

export default HarcaKazanScreen;
