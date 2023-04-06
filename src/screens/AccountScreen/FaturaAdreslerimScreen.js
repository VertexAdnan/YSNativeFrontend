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
  ActivityIndicator,
  Alert,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { Dropdown } from "react-native-element-dropdown";
import CheckBox from "@react-native-community/checkbox";
import { useFormik } from "formik";
import * as yup from "yup";

const FaturaAdreslerimScreen = () => {
  const [page, setPage] = useState(false);
  const [cities, setCities] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [neighboards, setNeigboards] = useState([]);
  const [isSelected, setSelection] = useState(false);
  const [value, setValue] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  const [adreslerim, setAdreslerim] = useState([]);
  const [modalmsg, setModalmsg] = useState("");
  const [updatepage, setUpdatepage] = useState(false);
  const [updateinfo, setUpdateinfo] = useState("");

  const customer_id = 3356;

  // kullanıcı adresleri ve il,ilce,mahalle getirme

  const getAdreslerim = async () => {
    try {
      const response = await fetch(
        `http://193.31.116.20/customer/getinvaddress/${customer_id}`,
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

  const sendAdres = async (
    unvan,
    vergidairesi,
    vergino,
    text,
    city,
    district,
    neighbord,
    kapino
  ) => {
    setIsloading(true);
    try {
      const response = await fetch("http://193.31.116.20/customer/setaddress", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          customer_id: customer_id,
          title: "",
          firstname: "",
          lastname: "",
          address_1: text,
          postcode: "",
          city_id: city,
          district_id: district,
          neighborhood_id: neighbord,
          home_no: kapino,
          company: unvan,
          tax_office: vergidairesi,
          tax_no: vergino,
        }),
      });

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

        formik.setFieldValue("unvan", "");
        formik.setFieldValue("vergidairesi", "");
        formik.setFieldValue("vergino", "");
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
    unvan,
    vergidairesi,
    vergino,
    text,
    city,
    district,
    neighbord,
    kapino
  ) => {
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
            title: "",
            firstname: "",
            lastname: "",
            address_1: text,
            postcode: "",
            city_id: city,
            district_id: district,
            neighborhood_id: neighbord,
            home_no: kapino,
            company: unvan,
            tax_office: vergidairesi,
            tax_no: vergino,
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
        formik.setFieldValue("unvan", "");
        formik.setFieldValue("vergidairesi", "");
        formik.setFieldValue("vergino", "");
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
    try {
      const response = await fetch(
        "http://193.31.116.20/customer/deleteaddress",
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
  };
  const formik = useFormik({
    initialValues: initialValues(),
    validationSchema: yup.object(validationSchema()),
    validateOnChange: false,
    onSubmit: (form) => {
      if (page) {
        sendAdres(
          form.unvan,
          form.vergidairesi,
          form.vergino,
          form.text,
          form.city,
          form.district,
          form.neighbord,
          form.kapino
        );
      } else if (updatepage) {
        updateAdres(
          form.unvan,
          form.vergidairesi,
          form.vergino,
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
        {page === false ? (
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
            Fatura Bilgilerim
          </Text>
        ) : (
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
            Yeni Fatura Adresi Ekle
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
                Yeni Fatura Adresi Ekle
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.body}>
            <View style={{ marginBottom: 50 }}>
              {adreslerim &&
                adreslerim.map((item, index) => (
                  <View key={index} style={styles.card}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Text style={styles.name}>{item.company}</Text>
                      <View>
                        <TouchableOpacity
                          onPress={() =>
                            setUpdatepage(true) ||
                            setUpdateinfo(item) ||
                            setPage(false)
                          }
                        >
                          <Image
                            source={require("../../assets/icons/note.png")}
                            resizeMode="stretch"
                            style={{
                              width: 25,
                              height: 25,

                              tintColor: "grey",
                            }}
                          />
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => deleteAdres(item.address_id)}
                        >
                          <Image
                            source={require("../../assets/icons/delete.png")}
                            resizeMode="stretch"
                            style={{
                              width: 20,
                              height: 20,
                              marginTop: 10,
                              tintColor: "grey",
                            }}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                    <View style={{ flexDirection: "row", width: "100%" }}>
                      <Text style={styles.lefttext}>Vergi Dairesi</Text>
                      <Text style={styles.righttext}>: {item.tax_office}</Text>
                    </View>
                    <View style={{ flexDirection: "row", width: "100%" }}>
                      <Text style={styles.lefttext}>Vergi No </Text>
                      <Text style={styles.righttext}>: {item.tax_no}</Text>
                    </View>
                    <View style={{ flexDirection: "row", width: "100%" }}>
                      <Text style={styles.lefttext}>Adres</Text>
                      <Text style={styles.righttext}>: {item.address_1}</Text>
                    </View>
                  </View>
                ))}
            </View>
          </ScrollView>
        </>
      )}
      {page && (
        <ScrollView style={styles.body}>
          <View style={{ marginBottom: 50 }}>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Ünvan</Text>
              <Text style={styles.textError}>{formik.errors.unvan}</Text>
              <TextInput
                style={styles.input}
                placeholder="Yapı Sepeti A.ş"
                autoCapitalize="sentences"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                returnKeyType="done"
                onSubmitEditing={() => Keyboard.dismiss()}
                onChangeText={(text) => formik.setFieldValue("unvan", text)}
                value={formik.values.unvan}
                autoCorrect={false}
              />
            </View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Vergi Dairesi</Text>
              <Text style={styles.textError}>{formik.errors.vergidairesi}</Text>
              <TextInput
                style={styles.input}
                placeholder="Yapı Sepeti "
                autoCapitalize="sentences"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                returnKeyType="done"
                onSubmitEditing={() => Keyboard.dismiss()}
                onChangeText={(text) =>
                  formik.setFieldValue("vergidairesi", text)
                }
                value={formik.values.vergidairesi}
                autoCorrect={false}
              />
            </View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Vergi Numrası</Text>
              <Text style={styles.textError}>{formik.errors.vergino}</Text>
              <TextInput
                style={styles.input}
                placeholder="Yapı Sepeti "
                autoCapitalize="sentences"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                returnKeyType="done"
                onSubmitEditing={() => Keyboard.dismiss()}
                onChangeText={(text) => formik.setFieldValue("vergino", text)}
                value={formik.values.vergino}
                autoCorrect={false}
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
                <View style={{ width: "50%" }}>
                  <Text style={styles.textError}>{formik.errors.city}</Text>
                  <Dropdown
                    style={styles.genderdropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    data={il}
                    search={true}
                    // maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder="İl"
                    value={formik.values.city}
                    onChange={(item) => {
                      formik.setFieldValue("city", item.value);
                      getDistircts(item.value);
                      setNeigboards([]);
                    }}
                  />
                </View>
                <View style={{ width: "50%" }}>
                  <Text style={styles.textError}>{formik.errors.district}</Text>
                  <Dropdown
                    style={styles.genderdropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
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
                  <Text style={styles.textError}>
                    {formik.errors.neighbord}
                  </Text>
                  <Dropdown
                    style={styles.genderdropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    data={mahalle}
                    search={true}
                    // maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder="Mahalle"
                    value={formik.values.neighbord}
                    onChange={(item) => {
                      formik.setFieldValue("neighbord", item.value);
                    }}
                  />
                </View>
                <View style={{ width: "50%" }}>
                  <Text style={styles.textError}>{formik.errors.kapino}</Text>
                  <TextInput
                    style={styles.kapinput}
                    placeholder="Kapı No"
                    autoCapitalize="characters"
                    placeholderTextColor={"grey"}
                    numberOfLines={1}
                    returnKeyType="done"
                    onSubmitEditing={() => Keyboard.dismiss()}
                    onChangeText={(text) =>
                      formik.setFieldValue("kapino", text)
                    }
                    value={formik.values.kapino}
                    autoCorrect={false}
                  />
                </View>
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
              <Text style={styles.textError}>{formik.errors.text}</Text>
              <TextInput
                editable
                multiline
                placeholder="Açık Adres"
                numberOfLines={4}
                maxLength={40}
                onChangeText={(text) => formik.setFieldValue("text", text)}
                value={formik.values.text}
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
                Geçerli Fatura Adresi Olarak Kaydet
              </Text>
            </View>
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
        </ScrollView>
      )}
      {updatepage && (
        <ScrollView style={styles.body}>
          <View style={{ marginBottom: 50 }}>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Ünvan</Text>
              <Text style={styles.textError}>{formik.errors.unvan}</Text>
              <TextInput
                style={styles.input}
                placeholder="Yapı Sepeti A.ş"
                autoCapitalize="sentences"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                returnKeyType="done"
                onSubmitEditing={() => Keyboard.dismiss()}
                onChangeText={(text) => formik.setFieldValue("unvan", text)}
                value={formik.values.unvan}
                autoCorrect={false}
              />
            </View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Vergi Dairesi</Text>
              <Text style={styles.textError}>{formik.errors.vergidairesi}</Text>
              <TextInput
                style={styles.input}
                placeholder="Yapı Sepeti "
                autoCapitalize="sentences"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                returnKeyType="done"
                onSubmitEditing={() => Keyboard.dismiss()}
                onChangeText={(text) =>
                  formik.setFieldValue("vergidairesi", text)
                }
                value={formik.values.vergidairesi}
                autoCorrect={false}
              />
            </View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Vergi Numrası</Text>
              <Text style={styles.textError}>{formik.errors.vergino}</Text>
              <TextInput
                style={styles.input}
                placeholder="Yapı Sepeti "
                autoCapitalize="sentences"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                returnKeyType="done"
                onSubmitEditing={() => Keyboard.dismiss()}
                onChangeText={(text) => formik.setFieldValue("vergino", text)}
                value={formik.values.vergino}
                autoCorrect={false}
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
                <View style={{ width: "50%" }}>
                  <Text style={styles.textError}>{formik.errors.city}</Text>
                  <Dropdown
                    style={styles.genderdropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    data={il}
                    search={true}
                    // maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder="İl"
                    value={formik.values.city}
                    onChange={(item) => {
                      formik.setFieldValue("city", item.value);
                      getDistircts(item.value);
                      setNeigboards([]);
                    }}
                  />
                </View>
                <View style={{ width: "50%" }}>
                  <Text style={styles.textError}>{formik.errors.district}</Text>
                  <Dropdown
                    style={styles.genderdropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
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
                  <Text style={styles.textError}>
                    {formik.errors.neighbord}
                  </Text>
                  <Dropdown
                    style={styles.genderdropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    data={mahalle}
                    search={true}
                    // maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder="Mahalle"
                    value={formik.values.neighbord}
                    onChange={(item) => {
                      formik.setFieldValue("neighbord", item.value);
                    }}
                  />
                </View>
                <View style={{ width: "50%" }}>
                  <Text style={styles.textError}>{formik.errors.kapino}</Text>
                  <TextInput
                    style={styles.kapinput}
                    placeholder="Kapı No"
                    autoCapitalize="characters"
                    placeholderTextColor={"grey"}
                    numberOfLines={1}
                    returnKeyType="done"
                    onSubmitEditing={() => Keyboard.dismiss()}
                    onChangeText={(text) =>
                      formik.setFieldValue("kapino", text)
                    }
                    value={formik.values.kapino}
                    autoCorrect={false}
                  />
                </View>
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
              <Text style={styles.textError}>{formik.errors.text}</Text>
              <TextInput
                editable
                multiline
                placeholder="Açık Adres"
                numberOfLines={4}
                maxLength={40}
                onChangeText={(text) => formik.setFieldValue("text", text)}
                value={formik.values.text}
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
                Geçerli Fatura Adresi Olarak Kaydet
              </Text>
            </View>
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
                onPress={() => setModalVisible(!modalVisible) || setPage(false)}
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
    unvan: "",
    vergidairesi: "",
    vergino: "",
    text: "",
    city: "",
    district: "",
    neighbord: "",
    kapino: "",
  };
}

function validationSchema() {
  return {
    unvan: yup.string().required("Ünvanınızı Yazınız.!"),
    vergidairesi: yup.string().required("Vergi Dairesini Yazınız.!"),
    vergino: yup.string().required("Vergi Numaranızı Yazınız.!"),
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
  },
  card: {
    width: "100%",
    height: 130,
    borderWidth: 1,
    padding: 10,
    borderColor: "lightgrey",
    borderRadius: 5,
    // flexDirection: 'row',
    // alignItems: 'flex-start',
    // justifyContent: 'center',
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
  lefttext: { width: "30%", color: "grey" },
  righttext: { width: "70%", color: "grey" },
});

export default FaturaAdreslerimScreen;
