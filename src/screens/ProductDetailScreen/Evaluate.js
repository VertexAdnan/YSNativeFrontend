import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image,
  Alert,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import EvaluateApprove from "./EvaluateApprove";
import CheckBox from "@react-native-community/checkbox";
import Stars from "react-native-stars";

const Evaluate = ({ navigation, setModalVisible2, userInfo, productInfo }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [text, onChangeText] = useState("");
  const [starrate, setStarrate] = useState(0);
  const [isSelected, setSelection] = useState(false);
  const [onayLoading, setOnayloading] = useState(false);
  

  const handleOpenModal = () => {
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setModalVisible2(true);
  };

  const handleTextChange = (newText) => {
    if (newText.length <= 320) {
      onChangeText(newText);
    }
  };

  const remainingChars = `${text.length}/${320}`;

  const sendReview = async () => {
    console.log("send çalıştı");
    console.log(
      JSON.stringify({
        customer_id: userInfo?.customer_id,
        product_id: productInfo?.product_id,
        review: text,
        rate: starrate,
        perm: isSelected,
      })
    );
    if (text === "" && starrate === 0) {
      Alert.alert("Yapı Sepeti", "Lütfen boş alanları doldurunuz!");
    } else {
      setOnayloading(true);
      try {
        const response = await fetch(
          `https://webv1.yapisepeti.com.tr/review/addtoproduct/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              customer_id: userInfo?.customer_id,
              product_id: productInfo?.product_id,
              review: text,
              rate: starrate,
              perm: isSelected,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        if (result) {
          setModalVisible(true);
          setOnayloading(false);
        } else {
          Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
          setIsloading(false);
          setModalVisible(false);
        }
      } catch (error) {
        setOnayloading(false);
        setModalVisible(false);
        console.log("sendReview  " + error);
        Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
      }
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center"}}>
      <View style={styles.container}>
        <View>
          <View style={styles.productcard}>
            <Image
              source={{ uri: productInfo?.image }}
              resizeMode="contain"
              style={styles.productImage}
            />
            <View style={{ marginRight: 10, flex: 3 }}>
              <Text numberOfLines={2} style={styles.productname}>
                {productInfo?.name}
              </Text>
              <View style={styles.star}>
                <Stars
                  default={productInfo?.rate}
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

                <Text>{productInfo?.rateCount}</Text>
              </View>
              <Text style={styles.price}>{productInfo?.price} TL</Text>
            </View>
          </View>
        </View>
        <View style={{ marginHorizontal: 50, alignItems: "center" }}>
          <Text
            style={{
              textAlign: "center",
              fontWeight: "700",
              fontSize: 16,
              color: "#4d4d4d",
            }}
          >
            Ürünü aşağıdan puanlayabilir ve yorum yazabilirsiniz.
          </Text>
          <View style={styles.star1}>
            <Stars
              default={1}
              update={(val) => {
                setStarrate(val);
              }}
              count={5}
              half={false}
              starSize={50}
              fullStar={
                <Image
                  source={require("../../assets/icons/star.png")}
                  resizeMode="stretch"
                  style={styles.degerlendirstarIconmodalyellow}
                />
              }
              emptyStar={
                <Image
                  source={require("../../assets/icons/star.png")}
                  resizeMode="stretch"
                  style={styles.degerlendirIconmodal}
                />
              }
            />
          </View>
        </View>
        <View style={styles.container2}>
          <TextInput
            multiline
            maxLength={320}
            value={text}
            onChangeText={handleTextChange}
            placeholder="Sorunuzu bu alana yapabilirsiniz."
            style={styles.input}
          />
          <Text style={styles.remainingChars}>{remainingChars}</Text>
        </View>
        <View style={{ flexDirection: "row", marginHorizontal: 20,paddingTop:5 }}>
          <CheckBox
            disabled={false}
            value={isSelected}
            onValueChange={(newValue) => setSelection(newValue)}
            style={styles.checkbox}
            boxType="square"
            onTintColor={isSelected ? "#ff6000" : "grey"}
            onCheckColor={isSelected ? "#ff6000" : "grey"}
          />
          <Text style={{ flex: 1, fontSize: 12 }}>
            Yorumlarda ismimin gözükmesine ve yorum detaylarının site genelinde
            kullanılmasına izin veriyorum.Aydınlatma metnine ulaşmak için
            tıklayın
          </Text>
        </View>
        <View style={styles.buton_container}>
          {/* <LinearGradient
        colors={['#fda13d', '#ff3d4e']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={{paddingHorizontal:5,borderRadius:5,marginRight:10}}
        >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeButton}>Vazgeç</Text>
        </TouchableOpacity>
        </LinearGradient> */}

          <LinearGradient
            colors={["#2fac66", "#009640"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ paddingHorizontal: 5, borderRadius: 5, marginLeft: 10,height:40,marginBottom:10 }}
          >
            <TouchableOpacity onPress={() => {
              sendReview();
              setModalVisible2(true);
              }}>
              <Text style={styles.closeButton}>Onayla</Text>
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
                <EvaluateApprove
                  setModalVisible={setModalVisible}
                  modalVisible={modalVisible}
                  handleCloseModal={handleCloseModal}
                  setModalVisible2={setModalVisible2}
                />
              </View>
            </Modal>
          </LinearGradient>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  productcard: {
    flexDirection: "row",
    // width: '95%',
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    // position: 'relative',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "lightgrey",
   
  },
  productImage: {
    height: 80,
    width: "90%",
    margin: 10,
    marginBottom: 10,
    flex: 1,
    borderWidth: 1,
    borderColor: "lightgrey",
  },
  price: {
    color: "#5b5b5b",
    fontWeight: "700",
    marginLeft: 10,
    marginTop: 5,
  },
  container: {
    backgroundColor: "white",
    minHeight: "60%",
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 20,
    marginHorizontal: 5,
    borderColor: "lightgrey",
  },
  closeButton: {
    paddingVertical: 5,
    paddingHorizontal: 25,
    color: "white",
    borderRadius: 5,
    margin: 5,
  },
  container2: {
    // alignItems: "center",
    // justifyContent: "center",
    paddingHorizontal: 16,
    flex:1,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: -20,
    maxHeight: "100%",
    minWidth:"100%",
    maxWidth:"100%",
    backgroundColor: "#e6e6e6",
    minHeight: "100%",
    textAlignVertical: "top",
  },
  remainingChars: {
    alignSelf: "flex-end",
    fontSize: 12,
    backgroundColor: "#e6e6e6",
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingRight: 5,
  },
  buton_container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 15,
    // flex:1,
    // maxHeight:80,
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
    marginBottom: 5,
    marginLeft: 10,
    color: "#5b5b5b",
    fontWeight: "700",
  },
  star: {
    flexDirection: "row",
    marginLeft: 10,
  },
  star1: {
    flexDirection: "row",
    marginLeft: 10,
    margin: 10,
  },
  starIcon1: {
    tintColor: "darkgrey",
    width: 15,
    height: 15,
    marginRight: 5,
  },
  starIcon: {
    tintColor: "darkgrey",
    width: 20,
    height: 20,
    marginRight: 5,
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
  checkbox: {
    marginBottom: 10,
    width: 20,
    height: 20,
    marginRight: 10,
  },
  degerlendirIconmodal: {
    tintColor: "darkgrey",
    width: 25,
    height: 25,
    marginRight: 5,
  },
  degerlendirstarIconmodalyellow: {
    tintColor: "darkgrey",
    width: 25,
    height: 25,
    marginRight: 5,
    tintColor: "#FFD700",
  },
});
export default Evaluate;
