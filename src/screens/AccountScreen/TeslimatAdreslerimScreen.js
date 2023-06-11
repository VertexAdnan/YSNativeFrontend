import React, { useState, useEffect, useContext } from "react";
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
  KeyboardAvoidingView,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { Dropdown } from "react-native-element-dropdown";
import CheckBox from "@react-native-community/checkbox";
import { useFormik } from "formik";
import * as yup from "yup";
import { AuthContext } from "../../context/AuthContext";

const TeslimatAdreslerimScreen = ({ navigation }) => {
  const [page, setPage] = useState("");

  const [isSelected, setSelection] = useState(false);
  const [value, setValue] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [adreslerim, setAdreslerim] = useState([]);
  const [cities, setCities] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [neighboards, setNeigboards] = useState([]);
  const [isLoading, setIsloading] = useState(false);

  const [modalmsg, setModalmsg] = useState("");
  const [updatepage, setUpdatepage] = useState(false);
  const [updateinfo, setUpdateinfo] = useState("");
  const [adresAra, setAdresara] = useState("");
  const [list, setList] = useState(null);

  const [teslimataddModal, setTeslimataddmodal] = useState(false);
  const [adresduzenleModal, setAdresduzenlemodal] = useState(false);
  const { userInfo } = useContext(AuthContext);
  const customer_id = userInfo?.customer_id;

  // kullanıcı adresleri ve il,ilce,mahalle getirme

  const getAdreslerim = async () => {
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/customer/getaddress/${customer_id}`,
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
      const response = await fetch(`https://webv1.yapisepeti.com.tr/cities`, {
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
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/districts/${id}`,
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
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/neighborhoods/${id}`,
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

  const sendAdres = async (
    adrestitle,
    text,
    city,
    district,
    neighbord,
    kapino
  ) => {
    setIsloading(true);
    try {
      const response = await fetch(
        "https://webv2.yapisepeti.com.tr/customer/setaddress",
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
            // status:isSelected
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
        formik.setFieldValue("adrestitle", "");
        formik.setFieldValue("text", "");
        formik.setFieldValue("city", "");
        formik.setFieldValue("district", "");
        formik.setFieldValue("neighbord", "");
        formik.setFieldValue("kapino", "");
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
  };

  // update adres

  const updateAdres = async (
    adrestitle,
    text,
    city,
    district,
    neighbord,
    kapino
  ) => {
    setIsloading(true);
    try {
      const response = await fetch(
        "https://webv2.yapisepeti.com.tr/customer/updateaddress",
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
            // status:isSelected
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
        formik.setFieldValue("adrestitle", "");
        formik.setFieldValue("text", "");
        formik.setFieldValue("city", "");
        formik.setFieldValue("district", "");
        formik.setFieldValue("neighbord", "");
        formik.setFieldValue("kapino", "");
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
  };

  const deleteAdres = async (id) => {
    if (adreslerim.length > 1) {
      try {
        const response = await fetch(
          "https://webv2.yapisepeti.com.tr/customer/deleteaddress",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              address_id: id,
              customer_id: customer_id,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        if (result.error === false) {
          setModalVisible(true);
          getAdreslerim();
          setModalmsg(result.response);
        } else {
          setModalVisible(false);
          Alert.alert("Yapı Sepeti", "Bir Hata Oluştu!");
        }
      } catch (error) {
        console.log("updateadress " + error);
        setModalVisible(false);
        Alert.alert("Yapı Sepeti", "Bir Hata Oluştu!");
      }
    }
  };

  const handleSearch = (text) => {
    const filteredList = adreslerim?.filter((item) => {
      const searcedText = text.toLowerCase();
      const adresTitle = item.address_1.toLowerCase();
      return adresTitle.indexOf(searcedText) > -1;
    });
    if (text !== "") {
      setList(filteredList);
    } else {
      setList(null);
    }
  };


  const formik = useFormik({
    initialValues: initialValues(),
    validationSchema: yup.object(validationSchema()),
    validateOnChange: false,
    onSubmit: (form) => {
      if (page === "new") {
        console.log("send adres");
        sendAdres(
          form.adrestitle,
          form.text,
          form.city,
          form.district,
          form.neighbord,
          form.kapino
        );
      } else if (updatepage === "update") {
        console.log("updte adres");
        updateAdres(
          form.adrestitle,
          form.text,
          form.city,
          form.district,
          form.neighbord,
          form.kapino
        );
      }
    },
  });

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
        {page === false ? (
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
           Teslimat Adreslerim
          </Text>
        ) : (
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
            Teslimat Adresi Ekle/Düzenle
          </Text>
        )}
        <Text></Text>
      </LinearGradient>
      {!page && !updatepage && (
        <>
          <View style={styles.butongroup}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                borderWidth: 1,
                padding: 10,
                borderColor: "lightgrey",
                borderRadius: 10,
                width: "48%",
                height: 40,
              }}
            >
              <TextInput
                // style={styles.input}
                style={{ width: "80%", padding: 0, height: "100%" }}
                placeholder="Adres Ara"
                autoCapitalize="sentences"
                autoCorrect={true}
                placeholderTextColor={"grey"}
                numberOfLines={1}
                onChangeText={(text) => setAdresara(text) || handleSearch(text)}
                value={adresAra}
              />
              <Image
                source={require("../../assets/icons/search.png")}
                resizeMode="stretch"
                style={{
                  width: 20,
                  height: 20,
                  marginRight: 5,
                }}
              />
            </View>

            <LinearGradient
              colors={["#fda13d", "#ff3d4e"]}
              style={[styles.adresgradient, { width: "50%" }]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
            >
              <Image
                source={require("../../assets/icons/musteripaneli/delivery_address_white.png")}
                resizeMode="stretch"
                style={{
                  width: 20,
                  height: 20,
                  tintColor: "#fff",
                  marginRight: 5,
                }}
              />
              <TouchableOpacity
                // onPress={() => setPage(true) || setUpdatepage(false)}
                onPress={() => setTeslimataddmodal(true) || setPage("new")}
              >
                <Text
                  style={[styles.btntext, { color: "#fff", fontWeight: "700" }]}
                >
                  Teslimat Adresi Elle
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
          <ScrollView style={styles.body}>
            <View style={{ marginBottom: 50 }}>
              {adreslerim[0]!==undefined ? (
                list !== null ? (
                  list.map((item, index) => (
                    <View key={index} style={styles.card}>
                      <View>
                        <Text style={styles.name}>{item.title}</Text>
                        <Text numberOfLines={2} style={styles.adres}>
                          {item.address_1}
                        </Text>
                      </View>
                      <View>
                        <TouchableOpacity
                          onPress={() =>
                            setAdresduzenlemodal(true) || setUpdateinfo(item)
                          }
                          style={{
                            padding: 5,
                            backgroundColor: "#3AADFC",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 10,
                          }}
                        >
                          <Image
                            source={require("../../assets/icons/musteripaneli/edit_button.png")}
                            resizeMode="stretch"
                            style={{
                              width: 20,
                              height: 20,

                              tintColor: "#fff",
                            }}
                          />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={{
                            padding: 5,
                            backgroundColor: "#Ff4242",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 10,
                            marginTop: 5,
                          }}
                          onPress={() => deleteAdres(item.address_id)}
                        >
                          <Image
                            source={require("../../assets/icons/musteripaneli/delete_button.png")}
                            resizeMode="stretch"
                            style={{
                              width: 20,
                              height: 20,

                              tintColor: "#fff",
                            }}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))
                ) : (
                  adreslerim.map((item, index) => (
                    <View key={index} style={styles.card}>
                      <View>
                        <Text style={styles.name}>{item.title}</Text>
                        <Text numberOfLines={2} style={styles.adres}>
                          {item.address_1}
                        </Text>
                      </View>
                      <View>
                        <TouchableOpacity
                          onPress={() =>
                            setAdresduzenlemodal(true) ||
                            setUpdateinfo(item) ||
                            setPage("update")
                          }
                          style={{
                            padding: 5,
                            backgroundColor: "#3AADFC",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 10,
                          }}
                        >
                          <Image
                            source={require("../../assets/icons/musteripaneli/edit_button.png")}
                            resizeMode="stretch"
                            style={{
                              width: 20,
                              height: 20,

                              tintColor: "#fff",
                            }}
                          />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={{
                            padding: 5,
                            backgroundColor: "#Ff4242",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 10,
                            marginTop: 5,
                          }}
                          onPress={() => deleteAdres(item.address_id)}
                        >
                          <Image
                            source={require("../../assets/icons/musteripaneli/delete_button.png")}
                            resizeMode="stretch"
                            style={{
                              width: 20,
                              height: 20,

                              tintColor: "#fff",
                            }}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))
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
            </View>
          </ScrollView>
        </>
      )}

      <Modal
        animationType="fade"
        transparent={true}
        visible={teslimataddModal}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setTeslimataddmodal(!teslimataddModal);
        }}
      >
        <View style={styles.centeredView}>
          <View
            style={{
              margin: 20,
              backgroundColor: "white",
              borderRadius: 20,
              padding: 25,
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.25,
              shadowRadius: 4,
              elevation: 5,
            }}
          >
            <View style={styles.inputCard}>
              <Text style={styles.label}>Adres Başlığı</Text>
              {formik.errors.adrestitle && (
                <Text style={styles.textError}>{formik.errors.adrestitle}</Text>
              )}
              <TextInput
                style={styles.input}
                placeholder="Yapı Sepeti A.ş"
                autoCapitalize="sentences"
                autoCorrect={false}
                placeholderTextColor={"grey"}
                numberOfLines={1}
                onChangeText={(text) =>
                  formik.setFieldValue("adrestitle", text)
                }
                value={formik.values.adrestitle}
                textColor={"#333333"}
              />
            </View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Teslimat Adresi</Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 10,
                }}
              >
                <View style={{ width: "50%" }}>
                  {formik.errors.city && (
                    <Text style={styles.textError}>{formik.errors.city}</Text>
                  )}

                  <Dropdown
                    style={styles.genderdropdown}
                    data={il}
                    search={true}
                    // maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder="İL"
                    value={formik.values.city}
                    onChange={(item) => {
                      formik.setFieldValue("city", item.value);
                      getDistircts(item.value);
                      setNeigboards([]);
                    }}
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
                <View style={{ width: "50%" }}>
                  {formik.errors.district && (
                    <Text style={styles.textError}>
                      {formik.errors.district}
                    </Text>
                  )}
                  <Dropdown
                    style={styles.genderdropdown}
                    data={ilce}
                    search={true}
                    // maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder="İLÇE"
                    value={formik.values.district}
                    onChange={(item) => {
                      formik.setFieldValue("district", item.value);
                      getNeighbord(item.value);
                    }}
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
                <View style={{ width: "50%" }}>
                  {formik.errors.neighbord && (
                    <Text style={styles.textError}>
                      {formik.errors.neighbord}
                    </Text>
                  )}
                  <Dropdown
                    style={styles.genderdropdown}
                    data={mahalle}
                    search={true}
                    // maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder="MAHALLE"
                    value={formik.values.neighbord}
                    onChange={(item) => {
                      formik.setFieldValue("neighbord", item.value);
                    }}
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
                <View style={{ width: "50%" }}>
                  {formik.errors.kapino && (
                    <Text style={styles.textError}>{formik.errors.kapino}</Text>
                  )}
                  <TextInput
                    style={styles.kapinput}
                    placeholder="Kapı No"
                    autoCapitalize="characters"
                    placeholderTextColor={"grey"}
                    numberOfLines={1}
                    onChangeText={(text) =>
                      formik.setFieldValue("kapino", text)
                    }
                    value={formik.values.kapino}
                    autoCorrect={false}
                    textColor={"#333333"}
                  />
                </View>
              </View>
            </View>
            {formik.errors.text && (
              <Text style={styles.textError}>{formik.errors.text}</Text>
            )}
            <View
              style={{
                backgroundColor: value,
                borderColor: "lightgrey",
                borderWidth: 1,
                borderRadius: 15,
                marginBottom: 10,
              }}
            >
              <TextInput
                editable
                multiline
                numberOfLines={4}
                placeholder="Açık Adres"
                style={{ padding: 10, height: 50, color: "#252525" }}
                placeholderTextColor={"grey"}
                onChangeText={(text) => formik.setFieldValue("text", text)}
                value={formik.values.text}
                autoCorrect={false}
                textColor={"#333333"}
              />
              <Text
                style={{
                  color: "grey",
                  alignSelf: "flex-end",
                  margin: 5,
                }}
              >
                1/320
              </Text>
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
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 10,
              }}
            >
              <LinearGradient
                colors={["#FDA13D", "#Ff4051"]}
                style={styles.buttongradient}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
              >
                <TouchableOpacity
                  onPress={() => setTeslimataddmodal(!teslimataddModal)}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text
                      style={{ fontSize: 16, color: "#fff", fontWeight: "600" }}
                    >
                      Kapat
                    </Text>
                  )}
                </TouchableOpacity>
              </LinearGradient>
              <LinearGradient
                colors={["#2fac66", "#009640"]}
                style={styles.buttongradient}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
              >
                <TouchableOpacity onPress={formik.handleSubmit}>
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
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={adresduzenleModal}
        onRequestClose={() => {
          setAdresduzenlemodal(!adresduzenleModal);
        }}
      >
        <View style={styles.centeredView}>
          <View
            style={{
              margin: 20,
              backgroundColor: "white",
              borderRadius: 20,
              padding: 25,
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.25,
              shadowRadius: 4,
              elevation: 5,
            }}
          >
            <View style={styles.inputCard}>
              <Text style={styles.label}>Adres Başlığı</Text>
              {formik.errors.adrestitle && (
                <Text style={styles.textError}>{formik.errors.adrestitle}</Text>
              )}
              <TextInput
                style={styles.input}
                placeholder={updateinfo.title}
                autoCapitalize="sentences"
                autoCorrect={false}
                placeholderTextColor={"grey"}
                numberOfLines={1}
                returnKeyType="done"
                onChangeText={(text) =>
                  formik.setFieldValue("adrestitle", text)
                }
                value={formik.values.adrestitle}
                textColor={"#333333"}
              />
            </View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Teslimat Adresi</Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 10,
                }}
              >
                <View style={{ width: "50%" }}>
                  {formik.errors.city && (
                    <Text style={styles.textError}>{formik.errors.city}</Text>
                  )}

                  <Dropdown
                    style={styles.genderdropdown}
                    data={il}
                    search={true}
                    // maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder="İL"
                    value={formik.values.city}
                    onChange={(item) => {
                      formik.setFieldValue("city", item.value);
                      getDistircts(item.value);
                      setNeigboards([]);
                    }}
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
                <View style={{ width: "50%" }}>
                  {formik.errors.district && (
                    <Text style={styles.textError}>
                      {formik.errors.district}
                    </Text>
                  )}
                  <Dropdown
                    style={styles.genderdropdown}
                    data={ilce}
                    search={true}
                    // maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder="İlçe"
                    value={formik.values.district}
                    onChange={(item) => {
                      formik.setFieldValue("district", item.value);
                      getNeighbord(item.value);
                    }}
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
                <View style={{ width: "50%" }}>
                  {formik.errors.neighbord && (
                    <Text style={styles.textError}>
                      {formik.errors.neighbord}
                    </Text>
                  )}
                  <Dropdown
                    style={styles.genderdropdown}
                    data={mahalle}
                    search={true}
                    // maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder="MAHALLE"
                    value={formik.values.neighbord}
                    onChange={(item) => {
                      formik.setFieldValue("neighbord", item.value);
                    }}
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
                <View style={{ width: "50%" }}>
                  {formik.errors.kapino && (
                    <Text style={styles.textError}>{formik.errors.kapino}</Text>
                  )}
                  <TextInput
                    style={styles.kapinput}
                    placeholder="Kapı No"
                    autoCapitalize="characters"
                    placeholderTextColor={"grey"}
                    numberOfLines={1}
                    onChangeText={(text) =>
                      formik.setFieldValue("kapino", text)
                    }
                    value={formik.values.kapino}
                    autoCorrect={false}
                  />
                </View>
              </View>
            </View>
            {formik.errors.text && (
              <Text style={styles.textError}>{formik.errors.text}</Text>
            )}
            <View
              style={{
                backgroundColor: value,
                borderColor: "lightgrey",
                borderWidth: 1,
                borderRadius: 15,
                marginBottom: 10,
              }}
            >
              <TextInput
                editable
                multiline
                numberOfLines={4}
                onChangeText={(text) => formik.setFieldValue("text", text)}
                value={formik.values.text}
                placeholder="Açık Adres"
                style={{ padding: 10, height: 60, color: "#252525" }}
                placeholderTextColor={"grey"}
                autoCorrect={false}
                textColor={"#333333"}
              />
              <Text
                style={{
                  color: "grey",
                  alignSelf: "flex-end",
                  margin: 5,
                }}
              >
                1/320
              </Text>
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
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 10,
              }}
            >
              <LinearGradient
                colors={["#FDA13D", "#Ff4051"]}
                style={styles.buttongradient}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
              >
                <TouchableOpacity
                  onPress={() => setAdresduzenlemodal(!adresduzenleModal)}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text
                      style={{ fontSize: 16, color: "#fff", fontWeight: "600" }}
                    >
                      Kapat
                    </Text>
                  )}
                </TouchableOpacity>
              </LinearGradient>
              <LinearGradient
                colors={["#2fac66", "#009640"]}
                style={styles.buttongradient}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
              >
                <TouchableOpacity onPress={formik.handleSubmit}>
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
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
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

function initialValues() {
  return {
    adrestitle: "",
    text: "",
    city: "",
    district: "",
    neighbord: "",
    kapino: "",
  };
}

function validationSchema() {
  return {
    adrestitle: yup.string().required("Adres Başlığınızı Yazınız.!"),
    text: yup.string().required("Açık Adresinizi Yazınız.!"),
    kapino: yup.string().required("Kapı Numaranızı Yazınız.!"),
    city: yup.string().required("İl Seçiniz.!"),
    district: yup.string().required("İlçe Seçiniz.!"),
    neighbord: yup.string().required("Mahalle Seçiniz.!"),
  };
}

const styles = StyleSheet.create({
  textError: {
    color: "#ab0000",
    fontSize: 12,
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
  buttongradient: {
    alignSelf: "center",
    width: 100,
    alignItems: "center",
    borderRadius: 10,

    padding: 10,
    margin: 5,
  },
  butongroup: {
    margin: 10,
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
    borderRadius: 10,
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
    borderColor: "lightgrey",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 10,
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
    padding: 5,
    borderRadius: 10,
    borderColor: "lightgrey",
    marginBottom: 10,
    height: 40,
  },
  label: {
    marginBottom: 10,
    fontWeight: "bold",
    fontSize: 14,
    marginLeft: 5,
  },
  genderdropdown: {
    height: 45,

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
    padding: 5,
    borderRadius: 10,
    borderColor: "lightgrey",
    height: 45,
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
    marginRight: 5,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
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
  adresgradient: {
    padding: 10,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default TeslimatAdreslerimScreen;
