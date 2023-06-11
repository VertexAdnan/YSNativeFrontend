/* eslint-disable react-native/no-inline-styles */
import React, { useState, useContext, useEffect } from "react";
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal,
  ActivityIndicator,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Alert,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { useFormik } from "formik";
import * as yup from "yup";
import LinearGradient from "react-native-linear-gradient";
import MaskInput from "react-native-mask-input";
import { AuthContext } from "../../context/AuthContext";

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
  { label: "Erkek", value: "0" },
  { label: "Kadın", value: "1" },
];

const LoginScreen = ({ navigation, route }) => {
  const [control, setControl] = useState(false);
  const { page } = route.params;
  const [visiblePass, setVisiblePass] = useState(true);
  const [visiblePasstwo, setVisiblePasstwo] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [loginmodalonay, setLoginmodalonay] = useState(false);
  const [modalmsg, setModalmsg] = useState("");
  const [registerisLoading, setIsloadingregister] = useState(false);
  const [smstekrarloading, setTekrarloading] = useState(false);
  const [smsgonderloading, setSmsgonderloading] = useState(false);
  const [smsmodal, setSmsmodal] = useState(false);
  const [smskod, setSmskod] = useState("");
  const { userInfo, logout, isLoading, kullanicikaydet } =
    useContext(AuthContext);
  const [foronay, setForonay] = useState("");
  const [timsestart, setTimestart] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [secondcountdown, setSecondCountdown] = useState(120);
  const [loginloading, setLoginloading] = useState(false);
  const [userinfo, setUserinfo] = useState(null);

 
  useEffect(() => {
    if (userInfo) {
      navigation.navigate(`${page}`);
    }
  }, [userInfo]);

  useEffect(() => {
    if (timsestart) {
      const timer = setInterval(() => {
        setCountdown((prevCountdown) =>
          prevCountdown > 0 ? prevCountdown - 1 : 0
        );
        setSecondCountdown((secondprevCountdown) =>
          secondprevCountdown > 0 ? secondprevCountdown - 1 : 0
        );
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [timsestart]);

  const login = async (kullaniciadi, password) => {
    console.log("login çalıştı");
    try {
      setLoginloading(true);
      const response = await fetch(`https://webv1.yapisepeti.com.tr/login`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: kullaniciadi.trim(),
          password: password.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);
      if (result.error === false) {
        setSmsmodal(true);
        setTimestart(true);
        setLoginloading(false);
        setUserinfo(result);
      } else {
        setLoginloading(false);
        setUserinfo(null);
        setModalmsg(result);
        setModalVisible(true);
      }
    } catch (error) {
      console.log("login  " + error);
      setLoginloading(false);
      setUserinfo(null);
      Alert.alert("Yapı Sepeti", `${error}`);
    }
  };

  const register = async (
    firstname,
    lastname,
    gender,
    email,
    sifre,
    telno,
    gsm
  ) => {
    try {
      setIsloadingregister(true);
      const response = await fetch(`https://webv1.yapisepeti.com.tr/register`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstname: firstname.trim(),
          lastname: lastname.trim(),
          gender: gender,
          email: email,
          password: sifre,
          telephone: gsm + telno,
        }),
      });

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);
      setModalmsg(result);
      setModalVisible(true);
      if (result.error === false) {
        setIsloadingregister(false);

        formik.setFieldValue("firstname", "");
        formik.setFieldValue("lastname", "");
        formik.setFieldValue("gender", "");
        formik.setFieldValue("email", "");
        formik.setFieldValue("sifre", "");
        formik.setFieldValue("sifretekrari", "");
        formik.setFieldValue("telno", "");
        formik.setFieldValue("gsm", "");
      } else {
        setIsloadingregister(false);
        setModalVisible(false);
        setModalmsg(result);
        setModalVisible(true);
      }
    } catch (error) {
      console.log("register  " + error);
      setIsloadingregister(false);
      Alert.alert("Yapı Sepeti", "Bir Hata Oluştu Tekrar Deneyiniz!");
    }
  };

  // useEffect(() => {
  //   if (smscontrol) {
  //     setSmsmodal(true);
  //     setTimestart(true);
  //   }
  // }, [smscontrol]);
  const navigationControl = () => {
    if (page === "Basket") {
      navigation.navigate("Basket", {
        screen: "PayScreen",
      });
    } else {
      navigation.navigate("Home", {
        screen: "Account",
      });
    }
  };

  const sendsmsonay = async () => {
    console.log(smskod);
    if (smskod === "") {
      Alert.alert("Yapı Sepeti", "SMS Kodunuzu yazınız.!");
    } else {
      console.log("çalıştı onay");
      setSmsgonderloading(true);
      try {
        console.log(
          JSON.stringify({
            email: foronay,
            customer_id: userinfo.customer_id,
            verify_code: smskod,
            token: userinfo.token,
          })
        );
        const response = await fetch(
          `https://webv1.yapisepeti.com.tr/customer/smsverify`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              email: foronay,
              customer_id: userinfo.customer_id,
              verify_code: smskod,
              token: userinfo.token,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        setLoginmodalonay(true);
        setModalmsg(result);

        if (result.error === false) {
          setSmsgonderloading(false);
          kullanicikaydet(userinfo);
          setSmsmodal(false);
          // navigation.navigate("Home", {
          //   screen: "Account",
          // });
          navigationControl();
          setTimestart(false);
        } else {
          setSmsgonderloading(false);
          setUserinfo(null);
        }
      } catch (error) {
        console.log("login  " + error);
        setSmsgonderloading(false);
        setSmsmodal(false);
        Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
        setUserinfo(null);
      }
    }
  };

  const sendsmstekrargonder = async () => {
    console.log("tekrar sms gönder çalıştı");
    setTekrarloading(true);
    setSmskod("");
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/customer/sendverifysms`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            customer_id: userinfo?.customer_id,
            token: userinfo?.token,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);
      if (result.error === false) {
        setTekrarloading(false);
        setSecondCountdown(120);
        setCountdown(60);
      }
    } catch (error) {
      console.log("sendverifysms  " + error);
      setTekrarloading(false);
      Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
    }
  };

  const expiresms = async () => {
    console.log("zaman sonra silinecek herşey");
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/customer/expiresms`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            customer_id: userinfo?.customer_id,
            token: userinfo?.token,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);

      if (result.error === false) {
        Alert.alert("Yapı Sepeti", "SMS süresi doldu!");
      } else {
        Alert.alert("Yapı Sepeti", "Bir hata oluştu.!");
      }
    } catch (error) {
      console.log("expiressms  " + error);
      Alert.alert("Yapı Sepeti", "Bir hata oluştu!");
    }
  };

  useEffect(() => {
    if (secondcountdown === 0) {
      expiresms();
      setSecondCountdown(120);
      setTimestart(false);
      setSmsmodal(false);
      logout();
    }
  }, [secondcountdown]);

  const formik = useFormik({
    initialValues: initialValues(control),
    validationSchema: yup.object(validationSchema(control)),
    validateOnChange: false,
    onSubmit: !control
      ? (form) => {
          login(form.kullaniciadi, form.password);
          setForonay(form.kullaniciadi);
        }
      : (form) => {
          register(
            form.firstname,
            form.lastname,
            form.gender,
            form.email,
            form.sifre,
            form.telno,
            form.gsm
          );
        },
    // onSubmit: (form) => {
    //   console.log("form çalışıyor");
    //   if (!control) {
    //     login(form.kullaniciadi, form.password);
    //     setForonay(form.kullaniciadi);
    //   } else {
    //     register(
    //       form.firstname,
    //       form.lastname,
    //       form.gender,
    //       form.email,
    //       form.sifre,
    //       form.telno,
    //       form.gsm
    //     );
    //   }
    // },
  });

  //   --Sifremi unuttum kısmı
  // webv1.yapisepeti.com.tr/customer/sendPwToken POST --> buradan kullanıcı hangi telefonla kayıt olduysa o numaraya token yolluyoruz
  // REQUEST:{
  // "customer_id"
  // }

  // webv1.yapisepeti.com.tr/customer/passwordVerify POST --> gelen token:"token" alanına yeni şifreyi de "password" alanına yazıp post ediyoruz güncellenmiş oluyor
  // {
  //     "customer_id":3031,
  //     "password":"test123",
  //     "token":"953592"

  // }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("../../assets/icons/musteripaneli/ys_logo.png")}
          resizeMode="contain"
          style={{
            width: 150,
            height: 70,
          }}
        />
        <View
          style={{
            borderWidth: 1,
            borderRadius: 50,
            padding: 5,
            alignItems: "center",
            justifyContent: "center",
            marginTop: -8,
          }}
        >
          <Image
            source={require("../../assets/icons/home/account.png")}
            resizeMode="contain"
            style={{
              width: 25,
              height: 25,
            }}
          />
        </View>
      </View>

      <ScrollView style={{ flex: 1 }}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={!control ? styles.buttonone : styles.buttonsecond}
            onPress={() => setControl(!control)}
          >
            <Text style={styles.buttontextone}>Giriş</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={control ? styles.buttonone : styles.buttonsecond}
            onPress={() => setControl(!control)}
          >
            <Text style={styles.buttontextone}>Üye Ol</Text>
          </TouchableOpacity>
        </View>
        {/* login */}
        {!control && (
          <View>
            <Text
              style={{
                fontSize: 16,
                color: "#5b5b5b",
                marginTop: 30,
                marginBottom: 10,
                alignSelf: "center",
                fontWeight: "bold",
              }}
            >
              Müşteri Paneli Giriş
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputext}>Kullanıcı Adı</Text>
              {formik.errors.kullaniciadi && (
                <Text style={styles.textError}>
                  {formik.errors.kullaniciadi}
                </Text>
              )}
              <TextInput
                style={styles.input}
                placeholder="email veya telefon ile giriş yap"
                autoCapitalize="none"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                onChangeText={(text) =>
                  formik.setFieldValue("kullaniciadi", text)
                }
                value={formik.values.kullaniciadi}
                autoCorrect={false}
                textColor={"#333333"}
              />
              <Text style={styles.inputext}>Şifre</Text>
              {formik.errors.password && (
                <Text style={styles.textError}>{formik.errors.password}</Text>
              )}
              <TextInput
                style={styles.input}
                placeholder="Şifrenizi Yazınız"
                autoCapitalize="none"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                onChangeText={(text) => formik.setFieldValue("password", text)}
                value={formik.values.password}
                textColor={"#333333"}
                autoCorrect={false}
              />
              <TouchableOpacity onPress={logout}>
                <Text style={styles.forgotpassword}>Şifremi Unuttum</Text>
              </TouchableOpacity>
            </View>
            <LinearGradient
              colors={["#fda13d", "#ff3d4e"]}
              style={styles.login}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
            >
              <Pressable onPress={formik.handleSubmit}>
                {loginloading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.buttontext}>Giriş</Text>
                )}
              </Pressable>
            </LinearGradient>
            <View style={styles.sosyalGroup}>
              <TouchableOpacity style={styles.sosyallogin}>
                <Image
                  source={require("../../assets/icons/sosyal/google.png")}
                  resizeMode="contain"
                  style={{
                    width: 25,
                    height: 25,
                    marginRight: 5,
                  }}
                />
                <Text style={styles.sosyaltext}>Google ile giriş yap</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.sosyallogin}>
                <Image
                  source={require("../../assets/icons/sosyal/apple.png")}
                  resizeMode="contain"
                  style={{
                    width: 25,
                    height: 25,
                    marginRight: 5,
                  }}
                />
                <Text style={styles.sosyaltext}>Apple ile giriş yap</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.infoGroup}>
              <Text style={styles.infotext}>Yapı Sepeti Uygulaması ile;</Text>
            </View>
            <View style={styles.infogroup2}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  marginBottom: 5,
                }}
              >
                <Image
                  source={require("../../assets/icons/nokta.webp")}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>Hızlı Alışveriş</Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  marginBottom: 5,
                }}
              >
                <Image
                  source={require("../../assets/icons/nokta.webp")}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>Kolay Ödeme</Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  marginBottom: 5,
                }}
              >
                <Image
                  source={require("../../assets/icons/nokta.webp")}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>
                  Farklı Teslimat Adresi Ekleme
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  marginBottom: 5,
                }}
              >
                <Image
                  source={require("../../assets/icons/nokta.webp")}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>Farklı Fatura Adresi Ekleme</Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  marginBottom: 5,
                }}
              >
                <Image
                  source={require("../../assets/icons/nokta.webp")}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>
                  Tüm Gelişmelerden Haberdar Olun
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  marginBottom: 5,
                }}
              >
                <Image
                  source={require("../../assets/icons/nokta.webp")}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>Bildirimler Anında Cebinde</Text>
              </View>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 20,
              }}
            >
              <Image
                source={require("../../assets/icons/safe.png")}
                resizeMode="contain"
                style={{
                  tintColor: "#2fac66",
                  width: 25,
                  height: 25,
                  marginRight: 5,
                }}
              />
              <Text
                style={{
                  color: "#2fac66",
                  fontSize: 16,
                }}
              >
                Güvenli Alışveriş
              </Text>
            </View>
          </View>
        )}

        {/* register */}
        {control && (
          <View style={{ marginTop: 20 }}>
            <View style={styles.secondinputGroup}>
              <Text style={styles.inputext}>Adınız</Text>
              {formik.errors.firstname && (
                <Text style={styles.textError}>{formik.errors.firstname}</Text>
              )}
              <TextInput
                style={styles.input}
                placeholder="Adınızı Yazınız"
                autoCapitalize="sentences"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                onChangeText={(text) => formik.setFieldValue("firstname", text)}
                value={formik.values.firstname}
                autoCorrect={false}
                textColor={"#333333"}
              />
              <Text style={styles.inputext}>Soyadınız</Text>
              {formik.errors.lastname && (
                <Text style={styles.textError}>{formik.errors.lastname}</Text>
              )}
              <TextInput
                style={styles.input}
                placeholder="Soyadınızı Yazınız"
                autoCapitalize="sentences"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                onChangeText={(text) => formik.setFieldValue("lastname", text)}
                value={formik.values.lastname}
                autoCorrect={false}
                textColor={"#333333"}
              />
              <Text style={styles.inputext}>Email Adresiniz</Text>
              {formik.errors.email && (
                <Text style={styles.textError}>{formik.errors.email}</Text>
              )}
              <TextInput
                style={styles.input}
                placeholder="Email"
                autoCapitalize="none"
                placeholderTextColor={"grey"}
                numberOfLines={1}
                onChangeText={(text) => formik.setFieldValue("email", text)}
                value={formik.values.email}
                autoCorrect={false}
              />
              {formik.errors.gender && (
                <Text style={styles.textError}>{formik.errors.gender}</Text>
              )}
              <Dropdown
                selectedTextProps={{
                  style: {
                    fontSize: 16,
                    color: "#333333",
                  },
                }}
                selectedTextStyle={{
                  fontSize: 16,
                  color: "#333333",
                }}
                itemTextStyle={{
                  color: "#333333",
                  fontSize: 14,
                }}
                baseColor="rgba(255, 255, 255, 1)"
                style={styles.genderdropdown}
                data={gender}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="Cinsiyet"
                searchPlaceholder="Search..."
                value={formik.values.gender}
                onChange={(item) => {
                  formik.setFieldValue("gender", item.value);
                }}
              />
              {formik.errors.telno && (
                <Text style={styles.textError}>{formik.errors.telno}</Text>
              )}
              {formik.errors.gsm && (
                <Text style={styles.textError}>{formik.errors.gsm}</Text>
              )}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: 10,
                  marginBottom: 20,
                }}
              >
                <Dropdown
                  selectedTextProps={{
                    style: {
                      fontSize: 16,
                      color: "#333333",
                    },
                  }}
                  selectedTextStyle={{
                    fontSize: 16,
                    color: "#333333",
                  }}
                  itemTextStyle={{
                    color: "#333333",
                    fontSize: 14,
                  }}
                  style={styles.dropdown}
                  data={data}
                  search
                  labelField="label"
                  valueField="value"
                  placeholder="Select"
                  searchPlaceholder="Search..."
                  value={formik.values.gsm}
                  onChange={(item) => {
                    formik.setFieldValue("gsm", item.value);
                  }}
                />
                <MaskInput
                  keyboardType="numeric"
                  autoCapitalize="characters"
                  style={styles.dropinput}
                  placeholder="Gsm ( Başında '0' olmadan )"
                  value={formik.values.telno}
                  onChangeText={(masked, unmasked) => {
                    formik.setFieldValue("telno", unmasked);
                  }}
                  mask={[/\d/, /\d/, /\d/, " ", /\d/, /\d/, /\d/, /\d/]}
                  theme={{
                    colors: { text: "#000" },
                  }}
                  placeholderTextColor={"grey"}
                  autoCorrect={false}
                  numberOfLines={1}
                  textColor={"#333333"}
                />
              </View>
              <Text style={styles.inputext}>Şifre</Text>
              {formik.errors.sifre && (
                <Text style={styles.textError}>{formik.errors.sifre}</Text>
              )}
              <View style={styles.boxtwo}>
                <TextInput
                  style={styles.inputtwo}
                  placeholder="En az 6 haneli"
                  autoCapitalize="none"
                  placeholderTextColor={"grey"}
                  numberOfLines={1}
                  onChangeText={(text) => formik.setFieldValue("sifre", text)}
                  value={formik.values.sifre}
                  autoCorrect={false}
                  secureTextEntry={visiblePass}
                  textColor={"#333333"}
                />
                <TouchableOpacity onPress={() => setVisiblePass(!visiblePass)}>
                  <Image
                    source={require("../../assets/icons/eye.png")}
                    resizeMode="contain"
                    style={{
                      width: 30,
                      height: 30,
                      tintColor: visiblePass ? "grey" : "#252525",
                    }}
                  />
                </TouchableOpacity>
              </View>

              <Text style={styles.inputext}>Şifre Tekrar</Text>
              {formik.errors.sifretekrari && (
                <Text style={styles.textError}>
                  {formik.errors.sifretekrari}
                </Text>
              )}
              <View style={styles.boxtwo}>
                <TextInput
                  autoComplete="password-new"
                  style={styles.inputtwo}
                  placeholder="En az 6 haneli"
                  autoCapitalize="none"
                  placeholderTextColor={"grey"}
                  numberOfLines={1}
                  onChangeText={(text) =>
                    formik.setFieldValue("sifretekrari", text)
                  }
                  value={formik.values.sifretekrari}
                  textColor={"#333333"}
                  autoCorrect={false}
                  secureTextEntry={visiblePasstwo}
                />
                <TouchableOpacity
                  onPress={() => setVisiblePasstwo(!visiblePasstwo)}
                >
                  <Image
                    source={require("../../assets/icons/eye.png")}
                    resizeMode="contain"
                    style={{
                      width: 30,
                      height: 30,
                      tintColor: visiblePasstwo ? "grey" : "#252525",
                    }}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.altinfo}>
              <Text style={styles.altinfotext}>
                Kişisel verileriniz{" "}
                <Text style={{ fontWeight: "bold" }}>Aydınlatma Metni</Text>{" "}
                kapsamında işlenmektedir.
              </Text>
              <Text style={styles.altinfotext}>
                “Üye ol” veya “Sosyal Hesap” butonlarından birine basarak
              </Text>
              <Text style={styles.altinfotext}>
                <Text style={{ fontWeight: "bold" }}>Üyelik Sözleşmesi</Text>
                ’ni,
                <Text style={{ fontWeight: "bold" }}>Rıza Metni</Text>’ni,{" "}
                <Text style={{ fontWeight: "bold" }}>Çerez Politikası</Text>
                ’nı okuduğunuzu ve kabul ettiğinizi onaylıyorsunuz.
              </Text>
            </View>
            <LinearGradient
              colors={["#ff3d4e", "#fda13d"]}
              style={styles.login}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
            >
              <Pressable onPress={formik.handleSubmit}>
                {registerisLoading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.buttontext}>Kaydol</Text>
                )}
              </Pressable>
            </LinearGradient>
            <Text
              style={{
                marginTop: 20,
                alignSelf: "center",
                color: "#5b5b5b",
                fontWeight: "bold",
                fontSize: 18,
              }}
            >
              veya
            </Text>
            <View style={styles.sosyalGrouptwo}>
              <TouchableOpacity style={styles.sosyallogin}>
                <Image
                  source={require("../../assets/icons/sosyal/google.png")}
                  resizeMode="contain"
                  style={{
                    width: 25,
                    height: 25,
                    marginRight: 5,
                  }}
                />
                <Text style={styles.sosyaltext}>Google ile giriş yap</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.sosyallogin}>
                <Image
                  source={require("../../assets/icons/sosyal/apple.png")}
                  resizeMode="contain"
                  style={{
                    width: 25,
                    height: 25,
                    marginRight: 5,
                  }}
                />
                <Text style={styles.sosyaltext}>Apple ile giriş yap</Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 30,
              }}
            >
              <Image
                source={require("../../assets/icons/safe.png")}
                resizeMode="contain"
                style={{
                  tintColor: "#2fac66",
                  width: 25,
                  height: 25,
                  marginRight: 5,
                }}
              />
              <Text
                style={{
                  color: "#2fac66",
                  fontSize: 16,
                }}
              >
                Güvenli Alışveriş
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* sms modalı */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={smsmodal}
        onRequestClose={() => {
          setSmsmodal(!smsmodal);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Image
              source={require("../../assets/icons/phoneokey.png")}
              resizeMode="stretch"
              style={{
                width: 50,
                height: 50,
                marginBottom: 20,
                transform: [{ rotate: "-20deg" }],
              }}
            />

            <Text style={styles.modalText}>
              Lütfen cep telefonunuza gönderdiğimiz doğrulama kodunu bu alana
              yazın.
            </Text>
            <TextInput
              style={styles.modalinput}
              placeholder="* * * * * * * *"
              autoCapitalize="characters"
              placeholderTextColor={"grey"}
              maxLength={6}
              numberOfLines={1}
              onChangeText={(text) => setSmskod(text)}
              value={smskod}
              autoCorrect={false}
              textColor={"#333333"}
            />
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
                <TouchableOpacity
                  onPress={sendsmstekrargonder}
                  disabled={countdown === 0 ? false : true}
                >
                  {smstekrarloading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#fff",
                        fontWeight: "bold",
                      }}
                    >
                      Tekrar Gönder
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
                <TouchableOpacity onPress={sendsmsonay}>
                  {smsgonderloading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#fff",
                        fontWeight: "bold",
                      }}
                    >
                      Onayla
                    </Text>
                  )}
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </View>
        {/* durum modalı */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={loginmodalonay}
          onRequestClose={() => {
            setLoginmodalonay(!loginmodalonay);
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
                <Pressable onPress={() => setLoginmodalonay(!loginmodalonay)}>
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
      </Modal>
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
              <Pressable
                onPress={() =>
                  setModalVisible(!modalVisible) || setControl(false)
                }
              >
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

function initialValues(control) {
  if (!control) {
    return {
      kullaniciadi: "",
      password: "",
    };
  } else {
    return {
      telno: "",
      sifre: "",
      sifretekrari: "",
      firstname: "",
      lastname: "",
      email: "",
      gsm: "",
    };
  }
}

function validationSchema(control) {
  if (!control) {
    return {
      kullaniciadi: yup.string().required("Kullanıcı Adınızı Yazınız.!"),
      password: yup.string().required("Şifrenizi Yazınız.!"),
    };
  } else {
    return {
      email: yup
        .string()
        .email("Emailiniz Uygun Formatta Giriniz.")
        .required("Email Adresinizi Yazınız."),
      firstname: yup.string().required("Adınızı Yazınız.!"),
      lastname: yup.string().required("Soyadınızı Yazınız.!"),
      telno: yup.string().required("Telefon Numaranızı Yazınız.!"),

      sifre: yup
        .string()
        .required("Şifrenizi Yazınız.!")
        .matches(/\w*[a-z]\w*/, "Şifreniz En Az Küçük Bir Harf İçermeli")
        .matches(/\w*[A-Z]\w*/, "Şifreniz En Az Büyük Bir Harf İçermeli")
        .matches(/\d/, "Şifreniz En Az Bir Sayı İçermeli")
        .min(8, ({ min }) => `Şifreniz en az ${min} karakter içermelidir.`),
      sifretekrari: yup
        .string()
        .required("Şifre Tekrarını Yazınız.!")
        .oneOf([yup.ref("sifre")], "Şifreniz Eşleşmiyor"),
      gender: yup.string().required("Cinsiyetinizi Seçiniz!"),
      gsm: yup.string().required("GSM Numaranızı Seçiniz"),
    };
  }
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
  header: {
    flexDirection: "row",
    width: "90%",
    justifyContent: "space-between",
    alignItems: "center",
    margin: 15,
    height: 50,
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
    backgroundColor: "#fff",
    height: 40,
    width: "50%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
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
    color: "#252525",
  },
  inputGroup: {
    width: "90%",
    borderRadius: 10,
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "lightgrey",
    padding: 15,
  },
  secondinputGroup: {
    width: "90%",
    borderRadius: 10,
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "lightgrey",
    padding: 15,
  },
  input: {
    borderWidth: 1,
    fontSize: 16,
    padding: 10,
    borderRadius: 10,
    borderColor: "lightgrey",
    marginBottom: 10,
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
    color: "#333333",
  },
  inputext: {
    fontSize: 16,
    color: "#252525",
    marginBottom: 10,
    fontWeight: "bold",
  },
  forgotpassword: {
    alignSelf: "flex-end",
    color: "#ff6000",
    fontSize: 18,
    fontWeight: "bold",
  },
  login: {
    marginTop: 20,
    alignSelf: "center",
    backgroundColor: "#ff6000",
    padding: 10,
    alignItems: "center",
    width: 180,
    borderRadius: 10,
  },
  buttontext: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  sosyalGroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginTop: 40,
    width: "100%",
  },
  sosyallogin: {
    alignSelf: "center",
    backgroundColor: "#e6e6e6",
    padding: 15,
    alignItems: "center",
    width: 180,
    borderRadius: 10,
    justifyContent: "center",
    flexDirection: "row",
  },
  sosyaltext: {
    fontSize: 16,
    color: "#333333",
  },
  infoGroup: {
    alignSelf: "center",
    width: "95%",
    backgroundColor: "#ffefd5",
    height: 50,
    marginTop: 20,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  infotext: {
    fontSize: 18,
    color: "#ff6000",
    fontWeight: "bold",
  },
  infogroup2: {
    marginBottom: 20,
    marginLeft: 20,
    marginTop: 20,
  },
  aciklama: {
    fontSize: 18,
    color: "#5b5b5b",
  },
  nokta: {
    width: 8,
    height: 8,
    marginRight: 10,
  },
  boxtwo: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    padding: 5,
    borderRadius: 10,
    borderColor: "lightgrey",
    marginBottom: 15,
    height: 50,
  },
  inputtwo: {
    width: "90%",
    fontSize: 16,
    height: "100%",
  },
  item: {
    padding: 17,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textItem: {
    flex: 1,
    fontSize: 16,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },

  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  dropdown: {
    height: 45,
    width: "40%",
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
    marginRight: 5,
  },
  genderdropdown: {
    height: 45,
    width: "100%",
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
    marginBottom: 5,
  },
  dropinput: {
    borderWidth: 1,
    fontSize: 12,
    padding: 10,
    borderRadius: 10,
    borderColor: "lightgrey",
    width: "60%",
  },
  altinfo: {
    width: "90%",
    alignItems: "flex-start",

    marginLeft: 20,
    marginTop: 20,
  },
  altinfotext: {
    color: "#5b5b5b",
    fontSize: 14,
    marginBottom: 5,
  },
  sosyalGrouptwo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginTop: 10,
    width: "100%",
    padding: 10,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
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
});

export default LoginScreen;
