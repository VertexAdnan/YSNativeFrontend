import React, { useState, useEffect } from "react";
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
  Alert,
  ActivityIndicator,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { Dropdown } from "react-native-element-dropdown";
import CheckBox from "@react-native-community/checkbox";

const TeslimatAdreslerimScreen = () => {
  const [page, setPage] = useState(false);
  const [text, onChangeText] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [neighbord, setNeigbord] = useState("");
  const [isSelected, setSelection] = useState(false);
  const [value, setValue] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [adreslerim, setAdreslerim] = useState([]);
  const [cities, setCities] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [neighboards, setNeigboards] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const [adrestitle, setAdrestitle] = useState("");
  const [kapino, setKapino] = useState("");
  const [modalmsg, setModalmsg] = useState("");
  const [updatepage, setUpdatepage] = useState(false);
  const [updateinfo, setUpdateinfo] = useState("");

  const customer_id = 3356;

  // kullanıcı adresleri ve il,ilce,mahalle getirme

  const getAdreslerim = async () => {
    try {
      const response = await fetch(
        `http://193.31.116.20/customer/getaddress/${customer_id}`,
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
        setAdreslerim(result);
      } else {
        setAdreslerim([]);
      }
    } catch (error) {
      console.log("getAdreslerim " + error);
    }
  };

  const getCity = async () => {
    try {
      const response = await fetch(`http://193.31.116.20/cities/`, {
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
        setCities(result);
      } else {
        setCities([]);
      }
    } catch (error) {
      console.log("getCity " + error);
    }
  };

  const getDistircts = async (id) => {
    try {
      const response = await fetch(`http://193.31.116.20/districts/${id}`, {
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
        setDistricts(result);
      } else {
        setDistricts([]);
      }
    } catch (error) {
      console.log("getDistircts " + error);
    }
  };

  const getNeighbord = async (id) => {
    try {
      const response = await fetch(`http://193.31.116.20/neighborhoods/${id}`, {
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
        setNeigboards(result);
      } else {
        setNeigboards([]);
      }
    } catch (error) {
      console.log("getDistircts " + error);
    }
  };

  useEffect(() => {
    getAdreslerim();
    getCity();
  }, []);

  const il = [];

  for (let index = 0; index < cities.length; index++) {
    il.push({
      label: cities[index].name,
      value: cities[index].id,
    });
  }

  const ilce = [];
  for (let index = 0; index < districts.length; index++) {
    ilce.push({
      label: districts[index].name,
      value: districts[index].id,
    });
  }

  const mahalle = [];
  for (let index = 0; index < neighboards.length; index++) {
    mahalle.push({
      label: neighboards[index].mahalle_adi,
      value: neighboards[index].id,
    });
  }

  // adres kayıt

  const sendAdres = async () => {
    if (
      adrestitle === "" ||
      city === "" ||
      district === "" ||
      neighbord === "" ||
      kapino === "" ||
      text === ""
    ) {
      Alert.alert("Yapı Sepeti", "Boş Alanları Doldurunuz Lütfen.!");
    } else {
      try {
        setIsloading(true);
        const response = await fetch(
          "http://193.31.116.20/customer/setaddress",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              customer_id: customer_id,
              title: adrestitle,
              firstname: "",
              lastname: "",
              address_1: text,
              postcode: "",
              city_id: city,
              district_id: district,
              neighborhood_id: neighbord,
              home_no: kapino,
              company: "",
              tax_office: "",
              tax_no: "",
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        if (result.error === false) {
          setIsloading(false);
          setModalVisible(true);
          setModalmsg(result.response);
          getAdreslerim();
          setCity("")
          setDistrict("")
          setNeigboards("")
          setAdrestitle("")
          setKapino("")
          onChangeText("")
        } else {
          setIsloading(false);
          setModalVisible(false);
          Alert.alert("Yapı Sepeti", "Bir Hata Oluştu!");
        }
      } catch (error) {
        console.log("sendAdres " + error);
        setIsloading(false);
        setModalVisible(false);
        Alert.alert("Yapı Sepeti", "Bir Hata Oluştu!");
      }
    }
  };

  // update adres

  const updateAdres = async () => {
    if (
      adrestitle === "" ||
      city === "" ||
      district === "" ||
      neighbord === "" ||
      kapino === "" ||
      text === ""
    ) {
      Alert.alert("Yapı Sepeti", "Boş Alanları Doldurunuz Lütfen.!");
    } else {
      setIsloading(true);
      try {
        const response = await fetch(
          "http://193.31.116.20/customer/updateaddress",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              address_id: updateinfo.address_id,
              customer_id: customer_id,
              title: adrestitle,
              firstname: "",
              lastname: "",
              address_1: text,
              postcode: "",
              city_id: city,
              district_id: district,
              neighborhood_id: neighbord,
              home_no: kapino,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        if (result.error === false) {
          setIsloading(false);
          setModalVisible(true);
          setModalmsg(result.response);
          getAdreslerim();
          setCity("")
          setDistrict("")
          setNeigboards("")
          setAdrestitle("")
          setKapino("")
          onChangeText("")
        } else {
          setIsloading(false);
          setModalVisible(false);
          Alert.alert("Yapı Sepeti", "Bir Hata Oluştu!");
        }
      } catch (error) {
        console.log("updateadress " + error);
        setIsloading(false);
        setModalVisible(false);
        Alert.alert("Yapı Sepeti", "Bir Hata Oluştu!");
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#ff3d4e"]}
        style={styles.gradient}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        {!page && !updatepage ? (
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
            Fatura Bilgilerim
          </Text>
        ) : (
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
            {!updatepage
              ? "Yeni Teslimat Adresi Ekle"
              : "Teslimat Adresi Güncelle"}
          </Text>
        )}
      </LinearGradient>
      {!page && !updatepage && (
        <>
          <View style={styles.butongroup}>
            <TouchableOpacity>
              <Text style={styles.btntext}>Hızlı İşlem</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderColor: "#ff6000",
                padding: 5,
                borderRadius: 5,
              }}
              onPress={() => setPage(true) || setUpdatepage(false)}
            >
              <Text style={[styles.btntext, { color: "#ff6000" }]}>
                Yeni Teslimat Adresi Ekle
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.body}>
            <View style={{ marginBottom: 50 }}>
              {adreslerim &&
                adreslerim.map((item, index) => (
                  <View key={index} style={styles.card}>
                    <View>
                      <Text style={styles.name}>{item.title}</Text>
                      <Text numberOfLines={2} style={styles.adres}>
                        {item.address_1}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() =>
                        setUpdatepage(true) ||
                        setUpdateinfo(item) ||
                        setPage(false)
                      }
                    >
                      <Image
                        source={require("../../assets/icons/note.png")}
                        resizeMode="center"
                        style={{
                          width: 30,
                          height: 30,
                          marginLeft: 10,
                          tintColor: "grey",
                        }}
                      />
                    </TouchableOpacity>
                  </View>
                ))}
            </View>
          </ScrollView>
        </>
      )}
      {page && (
        <ScrollView style={styles.body}>
          <View style={styles.inputCard}>
            <Text style={styles.label}>Adres Başlığı</Text>
            <TextInput
              style={styles.input}
              placeholder="Yapı Sepeti A.ş"
              autoCapitalize="sentences"
              autoCorrect={false}
              placeholderTextColor={"grey"}
              numberOfLines={1}
              returnKeyType="done"
              onSubmitEditing={() => Keyboard.dismiss()}
              onChangeText={(text) => setAdrestitle(text)}
              value={adrestitle}
            />
          </View>
          <View style={styles.inputCard}>
            <Text style={styles.label}>Adres</Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 10,
              }}
            >
              <Dropdown
                style={styles.genderdropdown}
                data={il}
                search={true}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="İl"
                value={city}
                onChange={(item) => {
                  setCity(item.value);
                  getDistircts(item.value);
                  setNeigboards([]);
                }}
              />
              <Dropdown
                style={styles.genderdropdown}
                data={ilce}
                search={true}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="İlçe"
                value={district}
                onChange={(item) => {
                  setDistrict(item.value);
                  getNeighbord(item.value);
                }}
              />
            </View>
          </View>
          <View style={styles.inputCard}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 10,
              }}
            >
              <Dropdown
                style={styles.genderdropdown}
                data={mahalle}
                search={true}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="Mahalle"
                value={neighbord}
                onChange={(item) => {
                  setNeigbord(item.value);
                }}
              />
              <TextInput
                style={styles.kapinput}
                placeholder="Kapı No"
                autoCapitalize="characters"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                returnKeyType="done"
                onSubmitEditing={() => Keyboard.dismiss()}
                onChangeText={(text) => setKapino(text)}
                value={kapino}
                autoCorrect={false}
              />
            </View>
          </View>

          <View
            style={{
              backgroundColor: value,
              borderColor: "lightgrey",
              borderWidth: 1,
              borderRadius: 5,
              marginBottom: 10,
            }}
          >
            <TextInput
              editable
              multiline
              numberOfLines={4}
              onChangeText={(text) => onChangeText(text)}
              value={text}
              placeholder="Açık Adres"
              style={{ padding: 10, height: 100, color: "#252525" }}
              placeholderTextColor={"grey"}
              returnKeyType="done"
              onSubmitEditing={() => Keyboard.dismiss()}
              autoCorrect={false}
            />
          </View>
          <View style={styles.checkboxContainer}>
            <CheckBox
              disabled={false}
              value={isSelected}
              onValueChange={(newValue) => setSelection(newValue)}
              style={styles.checkbox}
              boxType="square"
              onCheckColor={isSelected ? "#ff6000" : "grey"}
              onTintColor={isSelected ? "#ff6000" : "grey"}
            />
            <Text style={styles.label}>
              Geçerli Teslimat Adresi Olarak Kaydet
            </Text>
          </View>
          <LinearGradient
            colors={["#2fac66", "#009640"]}
            style={[styles.buttongradient, { marginTop: 100 }]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <TouchableOpacity onPress={sendAdres}>
              {isLoading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text
                  style={{ fontSize: 16, color: "#fff", fontWeight: "600" }}
                >
                  Kaydet
                </Text>
              )}
            </TouchableOpacity>
          </LinearGradient>
        </ScrollView>
      )}
      {updatepage && (
        <ScrollView style={styles.body}>
          <View style={styles.inputCard}>
            <Text style={styles.label}>Adres Başlığı</Text>
            <TextInput
              style={styles.input}
              placeholder={updateinfo.title}
              autoCapitalize="sentences"
              autoCorrect={false}
              placeholderTextColor={"grey"}
              numberOfLines={1}
              returnKeyType="done"
              onSubmitEditing={() => Keyboard.dismiss()}
              onChangeText={(text) => setAdrestitle(text)}
              value={adrestitle}
            />
          </View>
          <View style={styles.inputCard}>
            <Text style={styles.label}>Adres</Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 10,
              }}
            >
              <Dropdown
                style={styles.genderdropdown}
                data={il}
                search={true}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="İl"
                value={city}
                onChange={(item) => {
                  setCity(item.value);
                  getDistircts(item.value);
                  setNeigboards([]);
                }}
              />
              <Dropdown
                style={styles.genderdropdown}
                data={ilce}
                search={true}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="İlçe"
                value={district}
                onChange={(item) => {
                  setDistrict(item.value);
                  getNeighbord(item.value);
                }}
              />
            </View>
          </View>
          <View style={styles.inputCard}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 10,
              }}
            >
              <Dropdown
                style={styles.genderdropdown}
                data={mahalle}
                search={true}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="Mahalle"
                value={neighbord}
                onChange={(item) => {
                  setNeigbord(item.value);
                }}
              />
              <TextInput
                style={styles.kapinput}
                placeholder="Kapı No"
                autoCapitalize="characters"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                returnKeyType="done"
                onSubmitEditing={() => Keyboard.dismiss()}
                onChangeText={(text) => setKapino(text)}
                value={kapino}
                autoCorrect={false}
              />
            </View>
          </View>

          <View
            style={{
              backgroundColor: value,
              borderColor: "lightgrey",
              borderWidth: 1,
              borderRadius: 5,
              marginBottom: 10,
            }}
          >
            <TextInput
              editable
              multiline
              numberOfLines={4}
              onChangeText={(text) => onChangeText(text)}
              value={text}
              placeholder="Açık Adres"
              style={{ padding: 10, height: 100, color: "#252525" }}
              placeholderTextColor={"grey"}
              returnKeyType="done"
              onSubmitEditing={() => Keyboard.dismiss()}
              autoCorrect={false}
            />
          </View>
          <View style={styles.checkboxContainer}>
            <CheckBox
              disabled={false}
              value={isSelected}
              onValueChange={(newValue) => setSelection(newValue)}
              style={styles.checkbox}
              boxType="square"
              onCheckColor={isSelected ? "#ff6000" : "grey"}
              onTintColor={isSelected ? "#ff6000" : "grey"}
            />
            <Text style={styles.label}>
              Geçerli Teslimat Adresi Olarak Kaydet
            </Text>
          </View>
          <LinearGradient
            colors={["#2fac66", "#009640"]}
            style={[styles.buttongradient, { marginTop: 100 }]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <TouchableOpacity onPress={updateAdres}>
              {isLoading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text
                  style={{ fontSize: 16, color: "#fff", fontWeight: "600" }}
                >
                  Güncelle
                </Text>
              )}
            </TouchableOpacity>
          </LinearGradient>
        </ScrollView>
      )}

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
          <View style={styles.modalView}>
            <Image
              source={require("../../assets/icons/okey.png")}
              resizeMode="center"
              style={{
                width: 50,
                height: 50,
                marginBottom: 20,
              }}
            />
            <Text style={styles.modalText}>{modalmsg}</Text>

            <LinearGradient
              colors={["#fda13d", "#ff3d4e"]}
              style={styles.buttongradient}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
            >
              <Pressable
                onPress={() =>
                  setModalVisible(!modalVisible) ||
                  setPage(false) ||
                  setUpdatepage(false)
                }
              >
                <Text
                  style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}
                >
                  Kapat
                </Text>
              </Pressable>
            </LinearGradient>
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
    justifyContent: "center",
    padding: 15,
  },
  buttongradient: {
    alignSelf: "center",
    width: 100,
    alignItems: "center",
    borderRadius: 5,

    padding: 10,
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
    marginBottom: 10,
  },
  card: {
    width: "100%",
    minHeight: 80,
    borderWidth: 1,
    padding: 10,
    borderColor: "grey",
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#252525",
  },
  adres: {
    lineHeight: 20,
    marginTop: 5,
    marginLeft: 5,
    color: "#424242",
    width: 250,
  },
  input: {
    borderWidth: 1,
    fontSize: 16,
    padding: 15,
    borderRadius: 10,
    borderColor: "lightgrey",
    marginBottom: 10,
  },
  label: {
    marginBottom: 10,
    fontWeight: "bold",
    fontSize: 14,
    marginLeft: 5,
  },
  genderdropdown: {
    height: 45,
    width: "50%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 2,
    margin: 5,
  },
  dropinput: {
    borderWidth: 1,
    fontSize: 12,
    padding: 15,
    borderRadius: 10,
    borderColor: "lightgrey",
    width: "65%",
  },
  kapinput: {
    borderWidth: 1,
    fontSize: 12,
    padding: 15,
    borderRadius: 10,
    borderColor: "lightgrey",
    width: "50%",
  },
  checkboxContainer: {
    flexDirection: "row",

    alignItems: "center",
    marginTop: 10,
  },
  checkbox: {
    marginBottom: 10,
    width: 20,
    height: 20,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },
  modalView: {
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
});

export default TeslimatAdreslerimScreen;
