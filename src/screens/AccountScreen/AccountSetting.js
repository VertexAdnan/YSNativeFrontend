import React, { useState, useContext, useEffect } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Alert,
  Modal,
  Pressable,
  ActivityIndicator,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { Dropdown } from "react-native-element-dropdown";
import { useFormik, Formik } from "formik";
import * as yup from "yup";
import { AuthContext } from "../../context/AuthContext";
import MaskInput from "react-native-mask-input";
import CheckBox from "@react-native-community/checkbox";

const data = [
  { label: "+90(506)", value: "90506" },
  { label: "+90(507)", value: "90507" },
  { label: "+90(505)", value: "90505" },
  { label: "+90(551)", value: "90551" },
  { label: "+90(552)", value: "90552" },
  { label: "+90(553)", value: "90553" },
  { label: "+90(554)", value: "90554" },
  { label: "+90(555)", value: "90555" },
  { label: "+90(556)", value: "90556" },
  { label: "+90(557)", value: "90557" },
  { label: "+90(558)", value: "90558" },
  { label: "+90(559)", value: "90559" },
  { label: "+90(541)", value: "90541" },
  { label: "+90(542)", value: "90542" },
  { label: "+90(540)", value: "90540" },
  { label: "+90(543)", value: "90543" },
  { label: "+90(544)", value: "90544" },
  { label: "+90(545)", value: "90545" },
  { label: "+90(546)", value: "90546" },
  { label: "+90(547)", value: "90547" },
  { label: "+90(548)", value: "90548" },
  { label: "+90(549)", value: "90549" },
  { label: "+90(530)", value: "90530" },
  { label: "+90(532)", value: "90532" },
  { label: "+90(533)", value: "90533" },
  { label: "+90(534)", value: "90534" },
  { label: "+90(535)", value: "90535" },
  { label: "+90(536)", value: "90536" },
  { label: "+90(537)", value: "90537" },
  { label: "+90(538)", value: "90538" },
  { label: "+90(539)", value: "90539" },
];
const gender = [
  { label: "Erkek", value: "1" },
  { label: "Kadın", value: "0" },
];

const AccountSetting = ({ navigation }) => {
  const [page, setPage] = useState(1);
  const [kullaniciInfo, setKullaniciinfo] = useState([]);
  const { userInfo } = useContext(AuthContext);
  const [isLoading, setIsloading] = useState(false);
  const [gsmLoading, setGsmloading] = useState(false);
  const [passwordLoading, setPasswordloading] = useState(false);
  const [kisiselLoading, setKisiselloading] = useState(false);
  const [modalmsg, setModalmsg] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [sendForm, setSendform] = useState(1);
  const [cities, setCities] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [neighboards, setNeigboards] = useState([]);
  const [isSelected, setSelection] = useState(false);
  const [value, setValue] = useState("");

  const getCustomer = async () => {
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/customer/getCustomerInformation/${userInfo.customer_id}`,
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
        setKullaniciinfo(result.response);
      } else {
        setKullaniciinfo([]);
      }
    } catch (error) {
      console.log("getCustomer " + error);
    }
  };

  useEffect(() => {
    getCustomer();
    getCity();
  }, []);

  // const uyelikSend = async (email, gsm, telno, sifre) => {
  //   console.log("üyelik çalıştı");
  //   setIsloading(true);
  //   try {
  //     const response = await fetch(
  //       `https://webv1.yapisepeti.com.tr/customer/updateCustomerInformation/`,
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Accept: "application/json",
  //         },
  //         body: JSON.stringify({
  //           customer_id: userInfo.customer_id,
  //           email: email,
  //           password: sifre,
  //           telephone: gsm + telno,
  //         }),
  //       }
  //     );

  //     if (!response.ok) {
  //       throw new Error(`Error! status: ${response.status}`);
  //     }

  //     const result = await response.json();
  //     console.log(result);
  //     if (result.error === false) {
  //       setIsloading(false);
  //       setSmsmodal(true);
  //       formik.setFieldValue("email", "");
  //       formik.setFieldValue("sifre", "");
  //       formik.setFieldValue("sifretekrari", "");
  //       formik.setFieldValue("telno", "");
  //       formik.setFieldValue("gsm", "");
  //     } else {
  //       setIsloading(false);
  //       Alert.alert("Yapı Sepeti", "Bir Hata Oluştu Tekrar Deneyiniz!");
  //     }
  //   } catch (error) {
  //     console.log("register  " + error);
  //     setIsloading(false);
  //     Alert.alert("Yapı Sepeti", "Bir Hata Oluştu Tekrar Deneyiniz!");
  //   }
  // };

  const changemail = async (mail) => {
    console.log(mail);
    setIsloading(true);
    try {
      const response = await fetch(
        `http://193.31.116.20/customer/updateCustomerInformation`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: mail,
            customer_id: userInfo.customer_id,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);
      setModalVisible(true);
      setModalmsg(result);
      setIsloading(false);
    } catch (error) {
      setIsloading(false);
      console.log("changemail  " + error);
      Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
    }
  };

  const changephone = async (gsm, telno) => {
    setGsmloading(true);
    try {
      const response = await fetch(
        `http://193.31.116.20/customer/updateCustomerInformation`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            telephone: gsm + telno,
            customer_id: userInfo.customer_id,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);
      setModalVisible(true);
      setModalmsg(result);
      setGsmloading(false);
    } catch (error) {
      setGsmloading(false);
      console.log("changephone  " + error);
      Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
    }
  };
  const changepassword = async (password) => {
    setPasswordloading(true);
    try {
      const response = await fetch(
        `http://193.31.116.20/customer/updateCustomerInformation`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            password: password,
            customer_id: userInfo.customer_id,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);
      setModalVisible(true);
      setModalmsg(result);
      setPasswordloading(false);
    } catch (error) {
      setPasswordloading(false);
      console.log("changepassword  " + error);
      Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
    }
  };
  const kisiselSend = async (firstname, lastname, date, gender, tcno) => {
    console.log(date);
    setKisiselloading(true);
    try {
      const response = await fetch(
        `http://193.31.116.20/customer/updatePersonalInformation`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            customer_id: userInfo.customer_id,
            firstname: firstname,
            lastname: lastname,
            birthdate: date,
            gender: gender,
            tc: tcno,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);
      setModalVisible(true);
      setModalmsg(result);
      setKisiselloading(false);
      if (result.error === false) {
        formik.setFieldValue("firstname", "");
        formik.setFieldValue("lastname", "");
        formik.setFieldValue("gender", "");
        formik.setFieldValue("date", "");
        formik.setFieldValue("tcno", "");
      }
    } catch (error) {
      setKisiselloading(false);
      console.log("kisiselSend  " + error);
      Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
    }
  };
  const formik = useFormik({
    initialValues: initialValues(),
    validationSchema: yup.object(validationSchema(sendForm)),
    validateOnChange: false,
    onSubmit: (form) => {
      kisiselSend(
        form.firstname,
        form.lastname,
        form.date,
        form.gender,
        form.tcno
      );
    },
  });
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

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#Ff4051"]}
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

        <Text
          style={{
            color: "#fff",
            fontSize: 16,
            fontWeight: "700",
          }}
        >
          Hesap Ayarlarım
        </Text>
        <Text></Text>
      </LinearGradient>
      <View style={styles.butongroup}>
        <TouchableOpacity
          style={styles.buttongroupbutton}
          onPress={() => setPage(1)}
        >
          <LinearGradient
            colors={
              page === 1 ? ["#fda13d", "#Ff4051"] : ["#e6e6e6", "#e6e6e6"]
            }
            style={page === 1 ? styles.secondgradient : styles.normalgradient}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <Text
              style={[
                styles.btntext,
                { color: page === 1 ? "#fff" : "#4D4D4D" },
              ]}
            >
              Üyelik Bilgilerim
            </Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttongroupbutton}
          onPress={() => setPage(2)}
        >
          <LinearGradient
            colors={
              page === 2 ? ["#Ff4051", "#fda13d"] : ["#e6e6e6", "#e6e6e6"]
            }
            style={page === 2 ? styles.thirdgradient : styles.normalgradient}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <Text
              style={[
                styles.btntext,
                { color: page === 2 ? "#fff" : "#4D4D4D" },
              ]}
            >
              Kişisel Bilgilerim
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.body}>
        {page === 1 ? (
          <View>
            <Formik
              initialValues={{
                email: "",
              }}
              validationSchema={yup.object().shape({
                email: yup
                  .string()
                  .email("Emailinizi Uygun Formatta Giriniz.")
                  .required("Email Adresinizi Yazınız."),
              })}
              onSubmit={(values) => changemail(values.email)}
            >
              {({ setFieldValue, handleSubmit, values, errors, isValid }) => (
                <View style={styles.inputCard}>
                  <Text style={styles.label}>e-mail</Text>
                  {errors.email && (
                    <Text style={styles.textError}>{errors.email}</Text>
                  )}
                  <TextInput
                    style={styles.input}
                    // placeholder={
                    //   kullaniciInfo
                    //     ? kullaniciInfo.email
                    //     : "örnek@yapisepeti.com.tr"
                    // }
                    placeholder="örnek@yapisepeti.com.tr"
                    autoCapitalize="none"
                    placeholderTextColor={"grey"}
                    numberOfLines={1}
                    value={values.email}
                    keyboardType="email-address"
                    onChangeText={(text) => setFieldValue("email", text)}
                    autoCorrect={false}
                  />
                  <View style={styles.updategroup}>
                    <TouchableOpacity
                      disabled={!isValid}
                      onPress={handleSubmit}
                    >
                      {isLoading ? (
                        <ActivityIndicator
                          style={styles.update}
                          size="small"
                          color="#ff6000"
                        />
                      ) : (
                        <Text style={styles.update}>Güncelle</Text>
                      )}
                    </TouchableOpacity>
                    <TouchableOpacity
                      disabled={!isValid}
                      onPress={handleSubmit}
                    >
                      {isLoading ? (
                        <ActivityIndicator
                          style={styles.update}
                          size="small"
                          color="#ff6000"
                        />
                      ) : (
                        <Text style={styles.update}>Kaydet</Text>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </Formik>
            <Formik
              initialValues={{
                gsm: "",
                telno: "",
              }}
              validationSchema={yup.object().shape({
                gsm: yup.string().required("GSM Seçiniz"),
                telno: yup.string().required("Telefon Numaranızı Yazınız.!"),
              })}
              onSubmit={(values) => changephone(values.gsm, values.telno)}
            >
              {({ handleSubmit, setFieldValue, values, errors, isValid }) => (
                <View style={styles.inputCard}>
                  <Text style={styles.label}>GSM</Text>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: 10,
                      marginBottom: 20,
                    }}
                  >
                    <View style={{ width: "35%" }}>
                      {errors.gsm && errors.telno && (
                        <Text style={styles.textError}>{errors.gsm}</Text>
                      )}
                      <Dropdown
                        style={styles.dropdown}
                        data={data}
                        search
                        // maxHeight={200}
                        labelField="label"
                        valueField="value"
                        // placeholder={
                        //   kullaniciInfo ? kullaniciInfo.area : "Seçiniz"
                        // }
                        placeholder="Seçiniz"
                        searchPlaceholder="Search..."
                        onChange={(item) => setFieldValue("gsm", item.value)}
                        value={values.gsm}
                      />
                    </View>
                    <View style={{ width: "65%" }}>
                      {errors.telno && errors.gsm && (
                        <Text style={styles.textError}>{errors.telno}</Text>
                      )}
                      <MaskInput
                        keyboardType="numeric"
                        autoCapitalize="characters"
                        style={styles.dropinput}
                        // placeholder={
                        //   kullaniciInfo
                        //     ? kullaniciInfo.telephone?.substring(5)
                        //     : "Gsm ( Başında '0' olmadan )"
                        // }
                        placeholder="000 00 00"
                        onChangeText={(masked, unmasked) => {
                          setFieldValue("telno", unmasked);
                        }}
                        value={values.telno}
                        mask={[/\d/, /\d/, /\d/, " ", /\d/, /\d/, /\d/, /\d/]}
                        theme={{
                          colors: { text: "#000" },
                        }}
                        placeholderTextColor={"grey"}
                        autoCorrect={false}
                        numberOfLines={1}
                      />
                    </View>
                  </View>
                  <View style={styles.updategroup}>
                    <TouchableOpacity
                      disabled={!isValid}
                      onPress={handleSubmit}
                    >
                      {gsmLoading ? (
                        <ActivityIndicator
                          style={styles.update}
                          size="small"
                          color="#ff6000"
                        />
                      ) : (
                        <Text style={styles.update}>Güncele</Text>
                      )}
                    </TouchableOpacity>
                    <TouchableOpacity
                      disabled={!isValid}
                      onPress={handleSubmit}
                    >
                      {gsmLoading ? (
                        <ActivityIndicator
                          style={styles.update}
                          size="small"
                          color="#ff6000"
                        />
                      ) : (
                        <Text style={styles.update}>Kaydet</Text>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </Formik>
            <Formik
              initialValues={{
                sifre: "",
                sifretekrari: "",
              }}
              validationSchema={yup.object().shape({
                sifre: yup
                  .string()
                  .required("Şifrenizi Yazınız.!")
                  .matches(
                    /\w*[a-z]\w*/,
                    "Şifreniz En Az Küçük Bir Harf İçermeli"
                  )
                  .matches(
                    /\w*[A-Z]\w*/,
                    "Şifreniz En Az Büyük Bir Harf İçermeli"
                  )
                  .matches(/\d/, "Şifreniz En Az Bir Sayı İçermeli")
                  .min(
                    8,
                    ({ min }) => `Şifreniz en az ${min} karakter içermelidir.`
                  ),
                sifretekrari: yup
                  .string()
                  .required("Şifre Tekrarını Yazınız.!")
                  .oneOf([yup.ref("sifre")], "Şifreniz Eşleşmiyor"),
              })}
              onSubmit={(values) => changepassword(values.sifre)}
            >
              {({ handleSubmit, setFieldValue, values, errors, isValid }) => (
                <View style={styles.inputCard}>
                  <Text style={styles.label}>Şifre</Text>
                  {errors.sifre && (
                    <Text style={styles.textError}>{errors.sifre}</Text>
                  )}
                  <TextInput
                    style={styles.input}
                    placeholder="En az 6 haneli"
                    autoCapitalize="none"
                    placeholderTextColor={"grey"}
                    numberOfLines={1}
                    onChangeText={(text) => setFieldValue("sifre", text)}
                    value={values.sifre}
                    autoCorrect={false}
                  />
                  <Text style={styles.label}>Şifre Tekrarı</Text>
                  {errors.sifretekrari && (
                    <Text style={styles.textError}>{errors.sifretekrari}</Text>
                  )}
                  <TextInput
                    style={styles.input}
                    placeholder="En az 6 haneli"
                    autoCapitalize="none"
                    placeholderTextColor={"grey"}
                    numberOfLines={1}
                    onChangeText={(text) => setFieldValue("sifretekrari", text)}
                    value={values.sifretekrari}
                    autoCorrect={false}
                  />
                  <View style={styles.updategroup}>
                    <TouchableOpacity
                      disabled={!isValid}
                      onPress={handleSubmit}
                    >
                      {passwordLoading ? (
                        <ActivityIndicator
                          style={styles.update}
                          size="small"
                          color="#ff6000"
                        />
                      ) : (
                        <Text style={styles.update}>Güncele</Text>
                      )}
                    </TouchableOpacity>
                    <TouchableOpacity
                      disabled={!isValid}
                      onPress={handleSubmit}
                    >
                      {passwordLoading ? (
                        <ActivityIndicator
                          style={styles.update}
                          size="small"
                          color="#ff6000"
                        />
                      ) : (
                        <Text style={styles.update}>Kaydet</Text>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </Formik>
          </View>
        ) : (
          <View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Ad</Text>
              {formik.errors.firstname && (
                <Text style={styles.textError}>{formik.errors.firstname}</Text>
              )}
              <TextInput
                style={styles.input}
                placeholder="Ad"
                autoCapitalize="sentences"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                onChangeText={(text) => formik.setFieldValue("firstname", text)}
                value={formik.values.firstname}
                autoCorrect={false}
              />
            </View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Soyad</Text>
              {formik.errors.lastname && (
                <Text style={styles.textError}>{formik.errors.lastname}</Text>
              )}
              <TextInput
                style={styles.input}
                placeholder="Soyadınız"
                autoCapitalize="sentences"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                onChangeText={(text) => formik.setFieldValue("lastname", text)}
                value={formik.values.lastname}
                autoCorrect={false}
              />
            </View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>T.C. Kimlik No</Text>
              {formik.errors.tcno && (
                <Text style={styles.textError}>{formik.errors.tcno}</Text>
              )}
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="*** *** *** *** **"
                autoCapitalize="characters"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                onChangeText={(text) => formik.setFieldValue("tcno", text)}
                value={formik.values.tcno}
                autoCorrect={false}
                maxLength={11}
              />
            </View>
            <View style={styles.inputCard}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  // justifyContent: "space-between",
                }}
              >
                <View style={{ width: "40%" }}>
                  <Text style={styles.label}>Doğum Tarihi</Text>
                </View>

                <Text style={styles.label}>Cinsiyet</Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 10,
                }}
              >
                <View style={{ width: "40%" }}>
                  {formik.errors.date && (
                    <Text style={styles.textError}>{formik.errors.date}</Text>
                  )}
                  <View style={styles.boxtwo}>
                    <Image
                      source={require("../../assets/icons/account/date.png")}
                      resizeMode="contain"
                      style={{
                        width: 25,
                        height: 25,
                        marginLeft: 5,
                      }}
                    />
                    <MaskInput
                      keyboardType="numeric"
                      autoCapitalize="characters"
                      style={styles.dateinput}
                      placeholder="GG/AA/YYYY"
                      value={formik.values.date}
                      onChangeText={(masked, unmasked) => {
                        formik.setFieldValue("date", masked);
                      }}
                      mask={[
                        /\d/,
                        /\d/,
                        "-",
                        /\d/,
                        /\d/,
                        "-",
                        /\d/,
                        /\d/,
                        /\d/,
                        /\d/,
                      ]}
                      theme={{
                        colors: { text: "#000" },
                      }}
                      placeholderTextColor={"grey"}
                      autoCorrect={false}
                      numberOfLines={1}
                    />
                  </View>
                </View>
                <View style={{ width: "60%", margin: 5 }}>
                  {formik.errors.gender && (
                    <Text style={styles.textError}>{formik.errors.gender}</Text>
                  )}
                  <Dropdown
                    style={styles.genderdropdown}
                    data={gender}
                    search={false}
                    // maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder="Belirtmek İstemiyorum"
                    onChange={(item) =>
                      formik.setFieldValue("gender", item.value)
                    }
                    value={formik.values.gender}
                  />
                </View>
              </View>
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
                  {formik.errors.city && (
                    <Text style={styles.textError}>{formik.errors.city}</Text>
                  )}
                  <Dropdown
                    style={styles.ildropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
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
                  />
                </View>
                <View style={{ width: "50%" }}>
                  {formik.errors.district && (
                    <Text style={styles.textError}>
                      {formik.errors.district}
                    </Text>
                  )}
                  <Dropdown
                    style={styles.ildropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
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
                    style={styles.ildropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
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
                borderRadius: 10,
                marginBottom: 10,
                padding: 5,
              }}
            >
              {formik.errors.text && (
                <Text style={styles.textError}>{formik.errors.text}</Text>
              )}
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
              <Text style={{ alignSelf: "flex-end", color: "lightgrey" }}>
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
                onCheckColor={isSelected ? "#ff6000" : "#333333"}
                onTintColor={isSelected ? "#ff6000" : "#333333"}
              />
              <Text style={styles.checklabel}>
                Varsayılan teslimat adresi olarak kaydet.
              </Text>
            </View>
            <View style={styles.checkboxContainer}>
              <CheckBox
                disabled={false}
                value={isSelected}
                onValueChange={(newValue) => setSelection(newValue)}
                style={styles.checkbox}
                boxType="square"
                onCheckColor={isSelected ? "#ff6000" : "#333333"}
                onTintColor={isSelected ? "#ff6000" : "#333333"}
              />
              <Text style={styles.checklabel}>
                Varsayılan fatura adresi olarak kaydet.
              </Text>
            </View>
            <View style={styles.secondupdategroup}>
              <TouchableOpacity onPress={formik.handleSubmit}>
                <LinearGradient
                  colors={["#fda13d", "#Ff4051"]}
                  style={styles.desigtirgradient}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                >
                  {kisiselLoading ? (
                    <ActivityIndicator
                      style={styles.update}
                      size="small"
                      color="#fff"
                    />
                  ) : (
                    <Text style={styles.secondupdate}>Değiştir</Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity onPress={formik.handleSubmit}>
                <LinearGradient
                  colors={["#28E884", "#28A884"]}
                  style={styles.desigtirgradient}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                >
                  {kisiselLoading ? (
                    <ActivityIndicator
                      style={styles.secondupdate}
                      size="small"
                      color="#fff"
                    />
                  ) : (
                    <Text style={styles.secondupdate}>Onayla</Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {/* uyarı modalı */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {modalmsg.error === false ? (
              <Image
                source={require("../../assets/icons/okey.png")}
                resizeMode="center"
                style={{
                  width: 50,
                  height: 50,
                  marginBottom: 20,
                }}
              />
            ) : (
              <Image
                source={require("../../assets/icons/error.png")}
                resizeMode="center"
                style={{
                  width: 50,
                  height: 50,
                  marginBottom: 20,
                }}
              />
            )}

            <Text style={styles.modalText}>{modalmsg.response}</Text>

            <LinearGradient
              colors={["#fda13d", "#ff3d4e"]}
              style={styles.buttongradient}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
            >
              <Pressable onPress={() => setModalVisible(!modalVisible)}>
                <Text
                  style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}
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
    firstname: "",
    lastname: "",
    tcno: "",
    date: "",
    gender: "",
  };
}

function validationSchema(sendForm) {
  return {
    firstname: yup.string().required("Adınızı Yazınız.!"),
    lastname: yup.string().required("Soyadınızı Yazınız.!"),
    date: yup.string().required("Doğum Tarihiniz Yazınız!"),
    gender: yup.string().required("Cinsiyetinizi Seçiniz!"),
    tcno: yup.string().required("TC Kimlik Numaranızı Yazınız.!"),
  };
}

const styles = StyleSheet.create({
  textError: {
    color: "#ab0000",
    fontSize: 12,
    marginBottom: 5,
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
  secondgradient: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  thirdgradient: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  buttongroupbutton: {
    alignItems: "center",
    justifyContent: "center",
    width: "50%",
    height: "100%",
  },
  normalgradient: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
  },
  butongroup: {
    margin: 15,
    padding: 3,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#e6e6e6",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    borderRadius: 10,
    elevation: 8,
    width: "90%",
    height: 50,
  },
  btntext: {
    fontSize: 12,
    fontWeight: "bold",
  },
  body: {
    flex: 1,
    padding: 15,
  },
  inputCard: {},
  input: {
    borderWidth: 1,
    fontSize: 16,
    padding: 15,
    borderRadius: 10,
    borderColor: "lightgrey",
    marginBottom: 10,
  },

  kapinput: {
    borderWidth: 1,
    fontSize: 12,
    padding: 15,
    borderRadius: 10,
    borderColor: "lightgrey",
  },
  label: {
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 10,
    color: "#333333",
  },
  updategroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  secondupdategroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    marginBottom: 50,
  },
  secondupdate: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
  update: {
    fontSize: 16,
    color: "#ff6000",
    fontWeight: "bold",
    marginRight: 15,
    alignSelf: "flex-end",
  },
  desigtirgradient: {
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    margin: 5,
    width: 120,
  },
  dropdown: {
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

    borderColor: "lightgrey",
    borderWidth: 1,
    marginRight: -5,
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
  },
  dropinput: {
    fontSize: 12,
    padding: 15,
    borderColor: "lightgrey",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  dateinput: {
    padding: 15,
  },
  birtdate: {
    fontSize: 12,
    padding: 15,
    borderRadius: 10,
    borderColor: "lightgrey",
  },
  boxtwo: {
    backgroundColor: "#fff",

    borderRadius: 10,
    flexDirection: "row",
    marginRight: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    alignItems: "center",
  },
  textarea: {
    borderWidth: 1,
    fontSize: 16,
    padding: 15,
    borderRadius: 10,
    borderColor: "lightgrey",
    marginBottom: 10,
    height: 150,
  },
  checkboxContainer: {
    flexDirection: "row",
    // marginBottom: 50,
    alignItems: "center",
    marginTop: 10,
  },
  checkbox: {
    marginBottom: 10,
    width: 25,
    height: 25,
  },

  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 25,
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
  buttongradient: {
    alignSelf: "center",
    width: 120,
    alignItems: "center",
    borderRadius: 5,

    padding: 10,
    margin: 5,
  },
  modalinput: {
    borderWidth: 1,
    fontSize: 16,
    padding: 10,
    borderRadius: 10,
    borderColor: "lightgrey",
    marginBottom: 10,
    width: 250,
    alignItems: "center",
    textAlign: "center",
  },
  inputext: {
    fontSize: 16,
    color: "#252525",
    marginBottom: 10,
    fontWeight: "bold",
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
  ildropdown: {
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
  checklabel: {
    color: "#333333",
    fontSize: 14,
    marginBottom: 10,
    fontWeight: "700",
    marginLeft: 10,
  },
});

export default AccountSetting;
