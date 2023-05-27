import React, { useState, useEffect, useRef, useContext } from "react";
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
  FlatList,
  KeyboardAvoidingView,
} from "react-native";

import LinearGradient from "react-native-linear-gradient";
import io from "socket.io-client";
import { AuthContext } from "../../context/AuthContext";
import Stars from "react-native-stars";

const SorularimScreen = ({ navigation }) => {
  const [filter, setFilter] = useState("answered");
  const [control, setControl] = useState("product");
  const [modal, setModal] = useState(false);
  const [speakdetail, setSpeakdetail] = useState([]);
  const [response, setResponse] = useState([]);
  const [qaid, setQaid] = useState("");
  const [konusmalar, setKonusmalar] = useState([]);

  const flatListRef = useRef();
  const [messages, setMessages] = useState([]);
  const { userInfo } = useContext(AuthContext);
  // const customer_id = 3356;
  const customer_id = userInfo?.customer_id;

  const getAsk = async () => {
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/qa?customer_id=${customer_id}&type=${control}&filter=${filter}`,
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
      const response = await fetch(`https://webv2.yapisepeti.com.tr/qa/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result) {
        setSpeakdetail(result);
        setKonusmalar(result.qaMessages.reverse());
        setQaid(id);
      } else {
        setSpeakdetail([]);
      }
    } catch (error) {
      console.log("getSpeakinfo " + error);
    }
  };

  const sendMessagelate = async () => {
    try {
      const response = await fetch(`https://webv2.yapisepeti.com.tr/qa/addanswer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          qa_id: qaid,
          customer_id: customer_id,
          message: message,
        }),
      });

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);
      if (result.error === false) {
        getSpeakinfo(qaid);
      } else {
        Alert.alert("Yapı Sepeti", "Mesajınız İletilemedi Tekrar deneyiniz.");
      }
    } catch (error) {
      console.log("sendMessage " + error);
    }
  };

  console.log(speakdetail);

  useEffect(() => {
    getAsk();
  }, [control, filter]);

  const [socket, setSocket] = useState(null);
  const [message, setMessage] = useState("");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // Socket.IO Client instance oluştur
    const socketInstance = io(
      `http://193.31.116.20:7888/?customer_id=${customer_id}`
    );

    // socket değişkenine atama yap
    setSocket(socketInstance);
    socketInstance.on("answerToCustomer", (msg) => {
      setMessages((prevMessages) => [...prevMessages, msg]);
      getSpeakinfo();
      console.log(msg);
    });
    // Socket.IO Client bağlantısının durumunu kontrol et
    socketInstance.on("connect", () => {
      setConnected(true);
    });
    socketInstance.on("disconnect", () => {
      setConnected(false);
    });

    // Component kaldırıldığında socket bağlantısını kapat
    return () => {
      socketInstance.disconnect();
    };
  }, []);

  const sendMessage = (sellerid) => {
    if (message === "") {
      Alert.alert("Yapı Sepeti", "Lütfen Mesaj yazınız.!");
    } else {
      const data = {
        target: sellerid,
        message: message,
      };
      socket.emit("answerToCustomer", data);
      sendMessagelate();
      setMessage("");
    }
  };

  const renderSpeak = ({ item }) => (
    <View>
      {/* {item.isanswer === false ? ( */}
      <View style={styles.rightmsj}>
        <Text
          style={{
            color: "#333333",
            fontWeight: "bold",
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          {item.isanswer === false ? "Ben" : "Satıcı"}
        </Text>
        <View
          style={[
            styles.rightmsjcard,
            {
              backgroundColor: item.isanswer === false ? "#e8f8ff" : "#313F7A",
            },
          ]}
        >
          <Text
            style={{
              fontSize: 14,
              marginBottom: 10,
              color: item.isanswer === false ? "#333333" : "#fff",
              fontWeight: "500",
            }}
          >
            {item.message}
          </Text>
          <View style={styles.flexmsj}>
            <Text style={{ color: item.isanswer === false ? "grey" : "#fff" }}>
              {item.date_added}
            </Text>
          </View>
        </View>
        <Image
          source={require("../../assets/icons/tick.png")}
          resizeMode="stretch"
          style={{
            width: 20,
            height: 20,
            tintColor: item.isreaded === true ? "#4abef7" : "#333333",
          }}
        />
      </View>
      {/* ) : (
        <View style={styles.leftmsj}>
          <View style={styles.rightmsjcard}>
            <Text style={{ fontSize: 16, marginBottom: 10 }}>
              {item.message}
            </Text>
            <View style={styles.flexmsj}>
              <Text style={{ color: "grey" }}>{item.date_added}</Text>
              <Image
                source={require("../../assets/icons/tick.png")}
                resizeMode="stretch"
                style={{
                  width: 20,
                  height: 20,
                  tintColor: item.isreaded === true ? "#006a80" : "#252525",
                  marginLeft: 20,
                }}
              />
            </View>
          </View>
        </View>
      )} */}
    </View>
  );

  console.log(filter);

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
          Sorularım
        </Text>
        <Text></Text>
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
        <TouchableOpacity
          onPress={() => setFilter("answered")}
          style={styles.hızlıfiltre}
        >
          <Text
            style={{ color: filter === "answered" ? "#ff6000" : "#333333" }}
          >
            Cevaplanan{filter === "answered" && `(${response?.length})`}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setFilter("waiting")}
          style={styles.hızlıfiltre}
        >
          <Text style={{ color: filter === "waiting" ? "#ff6000" : "#333333" }}>
            Bekleyen{filter === "waiting" && `(${response?.length})`}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setFilter("all")}
          style={styles.hızlıfiltre}
        >
          <Text style={{ color: filter === "all" ? "#ff6000" : "#333333" }}>
            Tümü{filter === "all" && `(${response?.length})`}
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.body}>
        {response[0] !== undefined ? (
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
          <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
            {speakdetail && (
              <View style={styles.modalView}>
                {speakdetail.productInfo && (
                  <View style={styles.modalcardContainer}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "flex-start",
                        justifyContent: "flex-start",
                      }}
                    >
                      <Image
                        source={{ uri: speakdetail.productInfo.image }}
                        // source={require("../../assets/image/home/superfiyat1.jpeg")}
                        resizeMode="stretch"
                        style={{
                          width: 65,
                          height: 65,
                          borderRadius: 10,
                          marginRight: 10,
                        }}
                      />
                      <View
                        style={{
                          width: "45%",
                        }}
                      >
                        <Text
                          style={{
                            fontSize: 16,
                            fontWeight: "600",
                            color: "#fff",
                          }}
                          numberOfLines={2}
                        >
                          {speakdetail?.productInfo?.name}
                        </Text>
                        <Text
                          style={{
                            fontSize: 16,
                            fontWeight: "bold",
                            color: "#fff",
                            marginTop: 10,
                          }}
                          numberOfLines={2}
                        >
                          {speakdetail?.productInfo?.price} ₺
                        </Text>
                      </View>
                    </View>
                    <View
                      style={{
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <LinearGradient
                        colors={["#fda13d", "#ff3d4e"]}
                        style={styles.outgradient}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                      >
                        <TouchableOpacity onPress={() => setModal(!modal)}>
                          <Text
                            style={{
                              color: "#fff",
                              fontSize: 14,
                              fontWeight: "bold",
                            }}
                          >
                            Sohbeti Kapat
                          </Text>
                        </TouchableOpacity>
                      </LinearGradient>
                      <View style={styles.star}>
                        <Text
                          style={{
                            color: "#fff",
                            fontWeight: "bold",
                            marginRight: 5,
                            fontSize: 16,
                          }}
                        >
                          {speakdetail?.productInfo?.special}
                        </Text>
                        <Stars
                          default={speakdetail?.productInfo?.special}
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
                      </View>
                    </View>
                  </View>
                )}

                <ImageBackground
                  source={require("../../assets/image/sohbet.jpg")}
                  resizeMode="cover"
                  style={styles.image}
                >
                  <LinearGradient
                    colors={["#3AADFC", "#3A83FC"]}
                    style={styles.infogradient}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  >
                    <Image
                      source={require("../../assets/icons/info.png")}
                      resizeMode="stretch"
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 10,
                        marginRight: 2,
                        tintColor: "#fff",
                      }}
                    />
                  </LinearGradient>

                  {speakdetail.qaMessages ? (
                    <>
                      <FlatList
                        data={konusmalar}
                        ref={flatListRef}
                        renderItem={renderSpeak}
                        keyExtractor={(item, index) => index}
                        inverted={true}
                        onContentChange={() => {
                          flatListRef.current.scrollToEnd({ animated: true });
                        }}
                      />
                    </>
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
                  )}

                  <View style={styles.inputgroup}>
                    <TextInput
                      style={styles.input}
                      placeholder=""
                      autoCapitalize="sentences"
                      autoCorrect={false}
                      onChangeText={(text) => setMessage(text)}
                      value={message}
                      textColor={"#333333"}
                    />
                    <LinearGradient
                      colors={["#fda13d", "#ff3d4e"]}
                      style={styles.senbuttongradient}
                      start={{ x: 0, y: 0.5 }}
                      end={{ x: 1, y: 0.5 }}
                    >
                      <TouchableOpacity
                        onPress={() =>
                          sendMessage(speakdetail.qaMessages[0].seller_id)
                        }
                      >
                        <Image
                          source={require("../../assets/icons/send.png")}
                          resizeMode="stretch"
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: 10,
                            marginRight: 2,
                            tintColor: "#fff",
                          }}
                        />
                      </TouchableOpacity>
                    </LinearGradient>
                  </View>
                </ImageBackground>
              </View>
            )}
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  messageContainer: {
    alignSelf: "flex-end",
    alignItems: "flex-end",
    padding: 10,
    backgroundColor: "#1976d2",
    borderRadius: 3,
    marginBottom: 5,
    flexDirection: "row",
    maxWidth: 300,
  },
  messageContainerReceived: {
    alignSelf: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "#00796b",
  },
  messageText: {
    color: "#fff",
    fontSize: 15,
    marginEnd: 40,
  },
  messageTime: {
    color: "#fff",
    fontSize: 12,
    opacity: 0.7,
    marginStart: 10,
    position: "absolute",
    end: 10,
    bottom: 10,
  },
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
  senbuttongradient: {
    padding: 5,
    borderRadius: 10,
  },
  outgradient: {
    width: 120,
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  infogradient: {
    padding: 5,
    borderRadius: 10,
    margin: 5,
    width: 40,
    alignItems: "center",
    justifyContent: "center",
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
    borderRadius: 10,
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
    width: "90%",
    backgroundColor: "#e6e6e6",
    borderRadius: 10,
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
    backgroundColor: "#313F7A",
    padding: 10,
    minHeight: 100,
    flexDirection: "row",

    justifyContent: "space-between",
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
    padding: 5,
    borderRadius: 10,
    borderColor: "lightgrey",
    backgroundColor: "#fff",
    width: "85%",
    height: 45,
  },
  rightmsj: {
    flexDirection: "row",
    alignSelf: "flex-end",
    alignItems: "flex-end",
    marginBottom: 30,
    marginRight: 15,
    position: "relative",
    paddingTop: 20,
    // minHeight:100
  },
  rightmsjcard: {
    width: "80%",
    alignSelf: "flex-end",
    borderRadius: 10,
    marginRight: 10,
    padding: 10,

    borderWidth: 1,
    borderColor: "lightgrey",
    // minHeight:100
  },
  flexmsj: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "flex-end",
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
  star: {
    flexDirection: "row",
    marginBottom: 5,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  starIcon: {
    tintColor: "#fff",
    width: 15,
    height: 15,
    marginLeft: 5,
  },
});

export default SorularimScreen;
