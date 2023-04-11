import React, { useState, useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Pressable,
  Modal,
  ImageBackground,
  TextInput,
  ActivityIndicator,
  Alert,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

const SorularimScreen = () => {
  const [filter, setFilter] = useState("answered");
  const [control, setControl] = useState("product");
  const [modal, setModal] = useState(false);
  const [speakdetail, setSpeakdetail] = useState([]);
  const [response, setResponse] = useState([]);
  const [message, setMessage] = useState("");
  const [qaid, setQaid] = useState("");
  const scrollViewRef = useRef(null);
  const [isComponentReady, setIsComponentReady] = useState(false);

  const customer_id = 3356;

  const getAsk = async () => {
    try {
      const response = await fetch(
        `http://193.31.116.20/qa?customer_id=${customer_id}&type=${control}&filter=${filter}`,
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
      console.log(result);
      if (result) {
        setResponse(result);
      } else {
        setResponse([]);
      }
    } catch (error) {
      console.log("getAsk " + error);
    }
  };

  const getSpeakinfo = async (id) => {
    try {
      const response = await fetch(
        `http://193.31.116.20/qa/${id}?customer_id=${customer_id}`,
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
      console.log(result);
      if (result) {
        setSpeakdetail(result);
        setQaid(id);
      } else {
        setSpeakdetail([]);
      }
    } catch (error) {
      console.log("getSpeakinfo " + error);
    }
  };

  const sendMessage = async () => {
    if (message === "") {
      Alert.alert("Yapı Sepeti", "Mesajınızı Yazınız.!");
    } else {
      try {
        const response = await fetch(`http://193.31.116.20/qa/addquestion`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            customer_id: customer_id,
            seller_id: "2",
            message: message,
            product_id: "0",
          }),
        });

        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        if (result.error === false) {
          getSpeakinfo(qaid);
          setMessage("");
        } else {
          Alert.alert("Yapı Sepeti", "Mesajınız İletilemedi Tekrar deneyiniz.");
        }
      } catch (error) {
        console.log("sendMessage " + error);
      }
    }
  };
  useEffect(() => {
    getAsk();
  }, [control, filter]);

  useEffect(() => {
    if (isComponentReady) {
      scrollViewRef.current.scrollToEnd();
    }
  }, [isComponentReady]);

  const handleOnLayout = () => {
    setIsComponentReady(true);
  };


  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#ff3d4e"]}
        style={styles.gradient}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
          Sorularım
        </Text>
      </LinearGradient>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={control === "product" ? styles.buttonone : styles.buttonsecond}
          onPress={() => setControl("product")}
        >
          <Text
            style={
              control === "product"
                ? styles.buttontextone
                : styles.buttontextsecond
            }
          >
            Ürün Sorularım
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={control === "seller" ? styles.buttonone : styles.buttonsecond}
          onPress={() => setControl("seller")}
        >
          <Text
            style={
              control === "seller"
                ? styles.buttontextone
                : styles.buttontextsecond
            }
          >
            Satıcı Sorularım
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.butongroup}>
        <Text style={styles.btntext}>Hızlı Filitre</Text>
        <ScrollView
          pagingEnabled={false}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <TouchableOpacity
            onPress={() => setFilter("answered")}
            style={styles.hızlıfiltre}
          >
            <Text
              style={{ color: filter === "answered" ? "#ff6000" : "#252525" }}
            >
              Cevaplanan
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter("waiting")}
            style={styles.hızlıfiltre}
          >
            <Text
              style={{ color: filter === "waiting" ? "#ff6000" : "#252525" }}
            >
              Bekleyen
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter("all")}
            style={styles.hızlıfiltre}
          >
            <Text style={{ color: filter === "all" ? "#ff6000" : "#252525" }}>
              Tümü
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <ScrollView style={styles.body}>
        {response &&
          response.map((item, index) =>
            item.isanswer === "0" ? (
              <View key={index} style={styles.cardContainer}>
                <Pressable
                  onPress={() => setModal(true) || getSpeakinfo(item.qa_id)}
                  style={styles.card}
                >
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
                  <View style={{ width: "65%", marginLeft: 5 }}>
                    <Text numberOfLines={2}>{item.product_name}</Text>
                    <Text numberOfLines={2}>{item.last_message}</Text>
                  </View>
                  <Image
                    source={require("../../assets/icons/red.png")}
                    resizeMode="stretch"
                    style={{
                      width: 15,
                      height: 15,
                    }}
                  />
                  <Image
                    source={require("../../assets/icons/rightarrow.png")}
                    resizeMode="stretch"
                    style={{
                      width: 40,
                      height: 40,
                    }}
                  />
                </Pressable>
                <View style={styles.flex}>
                  <Text style={{ alignSelf: "flex-end" }}>
                    {item.date_added}
                  </Text>
                  <Image
                    source={require("../../assets/icons/tick.png")}
                    resizeMode="stretch"
                    style={{
                      width: 20,
                      height: 20,
                      tintColor: item.isreaded === "0" ? "#252525" : "#006a80",
                      marginLeft: 20,
                    }}
                  />
                </View>
              </View>
            ) : (
              <View key={index} style={styles.cardContainerfinish}>
                <Pressable
                  onPress={() => setModal(true) || getSpeakinfo(item.qa_id)}
                  style={styles.card}
                >
                  <Image
                    source={require("../../assets/icons/alansanslı.png")}
                    resizeMode="stretch"
                    style={{
                      width: 65,
                      height: 65,
                      borderRadius: 10,
                      marginRight: 2,
                    }}
                  />
                  <View style={{ width: "65%", marginLeft: 5 }}>
                    <Text
                      style={{
                        color: "#424242",
                        fontWeight: "bold",
                        fontSize: 16,
                      }}
                    >
                      {item.product_name}
                    </Text>
                    <Text>{item.last_message}</Text>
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
                <View style={styles.flex}>
                  <Text style={{ alignSelf: "flex-end" }}>
                    {item.date_added}
                  </Text>
                  <Image
                    source={require("../../assets/icons/tick.png")}
                    resizeMode="stretch"
                    style={{
                      width: 20,
                      height: 20,
                      tintColor: item.isreaded === "0" ? "#252525" : "#006a80",
                      marginLeft: 20,
                    }}
                  />
                </View>
              </View>
            )
          )}
      </ScrollView>

      {/* Konuşma sayfası*/}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modal}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModal(!modal);
        }}
      >
        <SafeAreaView style={styles.centeredView}>
          {speakdetail && (
            <View style={styles.modalView}>
              {speakdetail.productInfo && (
                <View style={styles.header}>
                  <View style={styles.modalcardContainer}>
                    <View style={styles.modalcard}>
                      <Image
                        source={{ uri: speakdetail.productInfo.image }}
                        resizeMode="stretch"
                        style={{
                          width: 65,
                          height: 65,
                          borderRadius: 10,
                          marginRight: 2,
                        }}
                      />
                      <View style={{ width: "75%", marginLeft: 5 }}>
                        <Text
                          style={{
                            color: "#fff",
                            fontWeight: "bold",
                            fontSize: 16,
                          }}
                          numberOfLines={3}
                        >
                          {speakdetail.productInfo.name}
                        </Text>
                        <Text
                          style={{
                            color: "#fff",
                            marginTop: 5,
                            fontWeight: "bold",
                            fontSize: 18,
                          }}
                        >
                          {speakdetail.productInfo.price} ₺
                        </Text>
                      </View>
                    </View>
                    <View
                      style={[
                        styles.star,
                        {
                          alignSelf: "flex-end",
                          alignItems: "center",
                        },
                      ]}
                    >
                      <Text
                        style={{
                          color: "#fff",
                          marginTop: 5,
                          fontWeight: "bold",
                          fontSize: 18,
                          marginRight: 5,
                        }}
                      >
                        {speakdetail.productInfo.rating}
                      </Text>
                      <Image
                        source={require("../../assets/icons/star.png")}
                        resizeMode="stretch"
                        style={[
                          styles.starIcon,
                          {
                            tintColor:
                              speakdetail.productInfo.total_one === "1"
                                ? "#FFD700"
                                : "grey",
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
                              speakdetail.productInfo.total_two === "1"
                                ? "#FFD700"
                                : "grey",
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
                              speakdetail.productInfo.total_three === "1"
                                ? "#FFD700"
                                : "grey",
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
                              speakdetail.productInfo.total_four === "1"
                                ? "#FFD700"
                                : "grey",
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
                              speakdetail.productInfo.total_five === "1"
                                ? "#FFD700"
                                : "grey",
                          },
                        ]}
                      />
                    </View>
                  </View>
                </View>
              )}
              <ImageBackground
                source={require("../../assets/image/konusma.jpeg")}
                resizeMode="cover"
                style={styles.image}
              >
                <Text
                  style={{
                    color: "#fff",
                    marginTop: 5,
                    fontWeight: "bold",
                    fontSize: 16,
                    marginRight: 5,
                    marginBottom: 10,
                  }}
                >
                  Mesajlaşma kuralları hakkında{" "}
                  <Text style={{ color: "#FFD700" }}>aydınlatma metni</Text>
                </Text>
                {speakdetail.qaMessages ? (
                  <ScrollView style={styles.modalbody} ref={scrollViewRef} onLayout={handleOnLayout}>
                    {speakdetail.qaMessages.map((item, index) => (
                      <View key={index}>
                        {item.isanswer === false ? (
                          <View  style={styles.rightmsj}>
                            <View style={styles.rightmsjcard}>
                              <Text style={{ fontSize: 16, marginBottom: 10 }}>
                                {item.message}
                              </Text>
                              <View style={styles.flexmsj}>
                                <Text style={{ color: "grey" }}>
                                  {item.date_added}
                                </Text>
                                <Image
                                  source={require("../../assets/icons/tick.png")}
                                  resizeMode="stretch"
                                  style={{
                                    width: 20,
                                    height: 20,
                                    tintColor:
                                      item.isreaded === "1"
                                        ? "#006a80"
                                        : "#252525",
                                    marginLeft: 20,
                                  }}
                                />
                              </View>
                            </View>
                          </View>
                        ) : (
                          <View style={styles.leftmsj}>
                            <View style={styles.rightmsjcard}>
                              <Text style={{ fontSize: 16, marginBottom: 10 }}>
                                {item.message}
                              </Text>
                              <View style={styles.flexmsj}>
                                <Text style={{ color: "grey" }}>
                                  {item.date_added}
                                </Text>
                                <Image
                                  source={require("../../assets/icons/tick.png")}
                                  resizeMode="stretch"
                                  style={{
                                    width: 20,
                                    height: 20,
                                    tintColor:
                                      item.isreaded === "1"
                                        ? "#006a80"
                                        : "#252525",
                                    marginLeft: 20,
                                  }}
                                />
                              </View>
                            </View>
                          </View>
                        )}
                      </View>
                    ))}
                  </ScrollView>
                ) : (
                  <View
                    style={{
                      alignItems: "center",
                      justifyContent: "center",
                      flex: 1,
                    }}
                  >
                    <ActivityIndicator size="large" color="#fff" />
                  </View>
                )}

                <View style={styles.inputgroup}>
                  <TextInput
                    style={styles.input}
                    placeholder=""
                    autoCapitalize="sentences"
                    // returnKeyType="done"
                    // onSubmitEditing={() => Keyboard.dismiss()}
                    autoCorrect={false}
                    onChangeText={(text) => setMessage(text)}
                    value={message}
                  />
                  <TouchableOpacity onPress={sendMessage}>
                    <Image
                      source={require("../../assets/icons/send.png")}
                      resizeMode="stretch"
                      style={{
                        width: 65,
                        height: 65,
                        borderRadius: 10,
                        marginRight: 2,
                      }}
                    />
                  </TouchableOpacity>
                </View>
              </ImageBackground>
            </View>
          )}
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

    elevation: 8,
    borderRadius: 5,
  },
  btntext: {
    fontWeight: "bold",
    width: "30%",
  },
  hızlıfiltre: {
    marginRight: 10,
  },
  buttonContainer: {
    height: 50,
    alignSelf: "center",
    width: 300,
    backgroundColor: "lightgrey",
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginTop: 10,
  },
  buttonone: {
    backgroundColor: "#ff6000",
    height: 40,
    width: "50%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  buttonsecond: {
    height: 40,
    width: "45%",
    alignItems: "center",
    justifyContent: "center",
  },
  buttontextone: {
    fontSize: 16,
    fontWeight: "500",
    color: "#fff",
  },
  buttontextsecond: {
    fontSize: 16,
    fontWeight: "500",
    color: "#252525",
  },
  body: {
    flex: 1,
    marginBottom: 10,
    padding: 10,
  },
  cardContainer: {
    backgroundColor: "#e8f8ff",
    borderRadius: 10,
    marginBottom: 10,
    padding: 10,
  },
  modalcardContainer: {
    backgroundColor: "#006a80",
    padding: 10,
  },
  cardContainerfinish: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "lightgrey",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modalcard: {
    flexDirection: "row",
    alignItems: "center",
  },
  flex: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  centeredView: {
    flex: 1,
    backgroundColor: "#fff",
  },
  modalView: {
    backgroundColor: "#fff",
    borderRadius: 20,
    width: "100%",
    marginBottom: 20,
    flex: 1,
  },
  star: {
    flexDirection: "row",
    marginTop: -25,
  },
  starIcon: {
    width: 23,
    height: 23,
  },
  image: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  inputgroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
    width: "100%",
  },
  input: {
    borderWidth: 1,
    fontSize: 16,
    padding: 15,
    borderRadius: 10,
    borderColor: "lightgrey",
    backgroundColor: "#fff",
    width: "80%",
  },
  rightmsj: {
    width: "80%",
    backgroundColor: "#e8f8ff",
    alignSelf: "flex-end",
    borderRadius: 10,
    marginRight: 10,
    padding: 10,
    marginBottom: 20,
  },
  rightmsjcard: {
    padding: 5,
  },
  flexmsj: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftmsj: {
    width: "70%",
    backgroundColor: "#dcf8c6",
    alignSelf: "flex-start",
    borderRadius: 10,
    marginRight: 10,
    padding: 10,
    marginBottom: 20,
  },
});

export default SorularimScreen;
