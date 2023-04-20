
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
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

const KuponlarimScreen = () => {
  const [filterkupon, setFilterkupon] = useState(1);
  const [allcoupons, setAllCopuns] = useState([]);
  const [filtercoupons, setFiltercoupons] = useState([]);
  const [kuponname, setKuponName] = useState("");
  const [saticikupon, setSaticiKupon] = useState([]);
  const [yapikupon, setYapiKupon] = useState([]);

  const customer_id = 3356;

  useEffect(() => {
    getcoupon();
  }, []);

  const getcoupon = async () => {
    try {
      const response = await fetch(
        `http://193.31.116.20/coupon/customer/${customer_id}`,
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
        setAllCopuns(result);
      } else {
        setAllCopuns([]);
      }
    } catch (error) {
      console.log("getcoupon " + error);
    }
  };

  useEffect(() => {
    if (allcoupons.coupons || allcoupons.userCoupons) {
      filtermethod(1);
    }
  }, [allcoupons]);

  const filtermethod = (id) => {
    setFilterkupon(id);

    switch (id) {
      case 1:
        setFiltercoupons(
          allcoupons.coupons.filter((kupon) => kupon.seller_id === "1")
        );
        setKuponName("Satıcı Kuponları");
        break;
      case 3:
        setFiltercoupons(
          allcoupons.coupons.filter((kupon) => kupon.seller_id === "0")
        );
        setKuponName("Yapı Sepeti Kuponları");
        break;
      case 2:
        setFiltercoupons(allcoupons.userCoupons);
        setKuponName("Harca Kazan Kuponlarım");
        break;
      case 0:
        setFiltercoupons(allcoupons);
        setKuponName("");
        setSaticiKupon(
          allcoupons.coupons.filter((kupon) => kupon.seller_id === "1")
        );
        setYapiKupon(
          allcoupons.coupons.filter((kupon) => kupon.seller_id === "0")
        );
        break;

      default:
        setFiltercoupons([]);
        break;
    }
  };

  console.log(filterkupon);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#ff3d4e"]}
        style={styles.gradient}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
          Kuponlarım
        </Text>
      </LinearGradient>
      <View style={styles.butongroup}>
        <Text style={styles.btntext}>Hızlı Filitre</Text>
        <ScrollView
          pagingEnabled={false}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <TouchableOpacity
            style={styles.hızlıfiltre}
            onPress={() => filtermethod(1)}
          >
            <Text style={{ color: filterkupon === 1 ? "#ff6000" : "#252525" }}>
              Satıcı Kuponları
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => filtermethod(2)}
            style={styles.hızlıfiltre}
          >
            <Text style={{ color: filterkupon === 2 ? "#ff6000" : "#252525" }}>
              Harca Kazan
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => filtermethod(3)}
            style={styles.hızlıfiltre}
          >
            <Text style={{ color: filterkupon === 3 ? "#ff6000" : "#252525" }}>
              Yapı Sepeti
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => filtermethod(0)}
            style={styles.hızlıfiltre}
          >
            <Text style={{ color: filterkupon === 0 ? "#ff6000" : "#252525" }}>
              Tümü
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <View style={styles.butongroup}>
        <Text style={styles.btntext}>Kategoriler</Text>
        <ScrollView
          pagingEnabled={false}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <TouchableOpacity style={styles.hızlıfiltre}>
            <Text>Ev Yaşam</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.hızlıfiltre}>
            <Text>Yapı Market</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.hızlıfiltre}>
            <Text>Spor & Outdoor</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.hızlıfiltre}>
            <Text>Bahçe & Pet Shop</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.hızlıfiltre}>
            <Text>Aydınlatma & Elektirik</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.hızlıfiltre}>
            <Text>Hırdavat & Otomotiv</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.hızlıfiltre}>
            <Text>Elektronik & Beyaz Eşya</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <ScrollView style={styles.body}>
        <View style={styles.cardcontainer}>
          {filtercoupons && (filterkupon === 1 || filterkupon === 3) && (
            <>
              <Text style={styles.kupontextheader}>{kuponname}</Text>
              {filtercoupons.map((item, index) => (
                <View key={index} style={styles.card}>
                  <View style={styles.cardleft}>
                    <Text style={styles.textone}>Tüm Kategoriler</Text>
                    <Text style={styles.textone}>
                      {item.cart_total}TL Üzeri Harcamalarınızda Geçerli
                    </Text>
                    <Text style={styles.textwo}>
                      Geçerlilik Tarihi : {item.date_start.slice(0, 10)} -
                      {item.date_end.slice(0, 10)}
                    </Text>

                    <View
                      style={{
                        flexDirection: "row",
                        marginTop: 5,
                        alignItems: "center",
                      }}
                    >
                      <Text>son</Text>
                      <Image
                        source={require("../../assets/icons/account/soniki.png")}
                        resizeMode="contain"
                        style={{
                          width: 25,
                          height: 25,
                        }}
                      />
                      <Text>gün</Text>
                    </View>
                  </View>
                  <View
                    style={[styles.cardRight, { backgroundColor: "#ff6000" }]}
                  >
                    <Text
                      style={{
                        fontSize: 18,
                        fontWeight: "900",
                        color: "#fff",
                        marginLeft: 15,
                      }}
                    >
                      {item.value} TL
                    </Text>
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "700",
                        color: "#fff",
                        marginLeft: 5,
                      }}
                    >
                      HK-{item.date_start.slice(0, 10).replaceAll("-", "")}
                    </Text>
                    <View style={styles.daire} />
                  </View>
                </View>
              ))}
            </>
          )}

          {filtercoupons && filterkupon === 2 && (
            <>
              <Text style={styles.kupontextheader}>{kuponname}</Text>
              {filtercoupons.map((item, index) => (
                <View key={index} style={styles.card}>
                  <View style={styles.cardleft}>
                    <Text style={styles.textone}>Tüm Kategoriler</Text>
                    <Text style={styles.textone}>
                      {item.value}TL Üzeri Harcamalarınızda Geçerli
                    </Text>
                    <Text style={styles.textwo}>
                      Geçerlilik Tarihi : {item.date_added.slice(0, 10)}
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        marginTop: 5,
                        alignItems: "center",
                      }}
                    >
                      <Text>son</Text>
                      <Image
                        source={require("../../assets/icons/account/soniki.png")}
                        resizeMode="contain"
                        style={{
                          width: 25,
                          height: 25,
                        }}
                      />
                      <Text>gün</Text>
                    </View>
                  </View>
                  <View
                    style={[styles.cardRight, { backgroundColor: "#ff6000" }]}
                  >
                    <Text
                      style={{
                        fontSize: 18,
                        fontWeight: "900",
                        color: "#fff",
                        marginLeft: 15,
                      }}
                    >
                      {item.value} TL
                    </Text>
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "700",
                        color: "#fff",
                        marginLeft: 5,
                      }}
                    >
                      HK-{item.date_added.slice(0, 10).replaceAll("-", "")}
                    </Text>
                    <View style={styles.daire} />
                  </View>
                </View>
              ))}
            </>
          )}

          {filtercoupons && filterkupon === 0 && (
            <>
              <Text style={styles.kupontextheader}>Harca Kazan Kuponlarım</Text>
              {filtercoupons.userCoupons.map((item, index) => (
                <View key={index} style={styles.card}>
                  <View style={styles.cardleft}>
                    <Text style={styles.textone}>Tüm Kategoriler</Text>
                    <Text style={styles.textone}>
                      {item.value}TL Üzeri Harcamalarınızda Geçerli
                    </Text>
                    <Text style={styles.textwo}>
                      Geçerlilik Tarihi : {item.date_added.slice(0, 10)}
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        marginTop: 5,
                        alignItems: "center",
                      }}
                    >
                      <Text>son</Text>
                      <Image
                        source={require("../../assets/icons/account/soniki.png")}
                        resizeMode="contain"
                        style={{
                          width: 25,
                          height: 25,
                        }}
                      />
                      <Text>gün</Text>
                    </View>
                  </View>
                  <View
                    style={[styles.cardRight, { backgroundColor: "#ff6000" }]}
                  >
                    <Text
                      style={{
                        fontSize: 18,
                        fontWeight: "900",
                        color: "#fff",
                        marginLeft: 25,
                      }}
                    >
                      {item.value} TL
                    </Text>
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "700",
                        color: "#fff",
                        marginLeft: 5,
                      }}
                    >
                      HK-{item.date_added.slice(0, 10).replaceAll("-", "")}
                    </Text>
                    <View style={styles.daire} />
                  </View>
                </View>
              ))}
              <Text style={styles.kupontextheader}>Yapı Sepeti Kuponları</Text>
              {yapikupon.map((item, index) => (
                <View key={index} style={styles.card}>
                  <View style={styles.cardleft}>
                    <Text style={styles.textone}>Tüm Kategoriler</Text>
                    <Text style={styles.textone}>
                      {item.cart_total}TL Üzeri Harcamalarınızda Geçerli
                    </Text>
                    <Text style={styles.textwo}>
                      Geçerlilik Tarihi : {item.date_start.slice(0, 10)} -
                      {item.date_end.slice(0, 10)}
                    </Text>

                    <View
                      style={{
                        flexDirection: "row",
                        marginTop: 5,
                        alignItems: "center",
                      }}
                    >
                      <Text>son</Text>
                      <Image
                        source={require("../../assets/icons/account/soniki.png")}
                        resizeMode="contain"
                        style={{
                          width: 25,
                          height: 25,
                        }}
                      />
                      <Text>gün</Text>
                    </View>
                  </View>
                  <View
                    style={[styles.cardRight, { backgroundColor: "#ff6000" }]}
                  >
                    <Text
                      style={{
                        fontSize: 18,
                        fontWeight: "900",
                        color: "#fff",
                        marginLeft: 15,
                      }}
                    >
                      {item.value} TL
                    </Text>
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "700",
                        color: "#fff",
                        marginLeft: 5,
                      }}
                    >
                      HK-{item.date_start.slice(0, 10).replaceAll("-", "")}
                    </Text>
                    <View style={styles.daire} />
                  </View>
                </View>
              ))}
              <Text style={styles.kupontextheader}>Satıcı Kuponları</Text>
              {saticikupon.map((item, index) => (
                <View key={index} style={styles.card}>
                  <View style={styles.cardleft}>
                    <Text style={styles.textone}>Tüm Kategoriler</Text>
                    <Text style={styles.textone}>
                      {item.cart_total}TL Üzeri Harcamalarınızda Geçerli
                    </Text>
                    <Text style={styles.textwo}>
                      Geçerlilik Tarihi : {item.date_start.slice(0, 10)} -
                      {item.date_end.slice(0, 10)}
                    </Text>

                    <View
                      style={{
                        flexDirection: "row",
                        marginTop: 5,
                        alignItems: "center",
                      }}
                    >
                      <Text>son</Text>
                      <Image
                        source={require("../../assets/icons/account/soniki.png")}
                        resizeMode="contain"
                        style={{
                          width: 25,
                          height: 25,
                        }}
                      />
                      <Text>gün</Text>
                    </View>
                  </View>
                  <View
                    style={[styles.cardRight, { backgroundColor: "#ff6000" }]}
                  >
                    <Text
                      style={{
                        fontSize: 18,
                        fontWeight: "900",
                        color: "#fff",
                        marginLeft: 15,
                      }}
                    >
                      {item.value} TL
                    </Text>
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "700",
                        color: "#fff",
                        marginLeft: 5,
                      }}
                    >
                      HK-{item.date_start.slice(0, 10).replaceAll("-", "")}
                    </Text>
                    <View style={styles.daire} />
                  </View>
                </View>
              ))}
            </>
          )}
        </View>
      </ScrollView>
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
    margin: 10,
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
    borderRadius: 5,
    elevation: 8,
  },
  btntext: {
    fontWeight: "bold",
    width: "30%",
  },
  hızlıfiltre: {
    marginRight: 10,
  },
  body: {
    flex: 1,
    marginBottom: 20,
  },
  kupontextheader: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#252525",
    marginBottom: 20,
    marginTop: 10,
  },
  cardcontainer: {
    padding: 15,
  },
  card: {
    width: "100%",
    height: 150,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,

    elevation: 10,
    backgroundColor: "#fff",

    borderRadius: 10,
    flexDirection: "row",
    marginBottom: 10,
  },
  cizgi: {
    width: "100%",
    borderWidth: 1,
    borderColor: "lightgrey",
  },
  cardleft: {
    width: "60%",
    height: "100%",
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  cardRight: {
    width: "40%",
    // backgroundColor: '#ff6000',
    height: "100%",
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    position: "relative",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  daire: {
    position: "absolute",
    top: "25%",
    right: -55,
    width: 80,
    height: 80,
    borderRadius: 120,
    backgroundColor: "#fff",
  },
  textone: {
    fontSize: 16,
    color: "#424242",
    fontWeight: "bold",
    marginBottom: 5,
  },
  textwo: {
    color: "grey",
    fontSize: 14,
  },
  alttext: {
    fontSize: 12,
  },
});

export default KuponlarimScreen;
