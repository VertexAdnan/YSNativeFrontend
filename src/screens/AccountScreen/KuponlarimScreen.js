import React from "react";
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
          <TouchableOpacity style={styles.hızlıfiltre}>
            <Text>Satıcı Kuponları</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.hızlıfiltre}>
            <Text>Harca Kazan</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.hızlıfiltre}>
            <Text>Yapı Sepeti</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.hızlıfiltre}>
            <Text>Tümü</Text>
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
          <Text style={styles.kupontextheader}>Harca Kazan Kuponlarım</Text>
          <View style={styles.card}>
            <View style={styles.cardleft}>
              <Text style={styles.textone}>Tüm Kategoriler</Text>
              <Text style={styles.textone}>
                100TL Üzeri Harcamalarınızda Geçerli
              </Text>
              <Text style={styles.textwo}>
                Geçerlilik Tarihi : 09.02.2023 - 09.02.2023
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
            <View style={[styles.cardRight, { backgroundColor: "#ff6000" }]}>
              <View
                style={{
                  borderStyle: "dashed",
                  borderWidth: 1,
                  borderColor: "green",
                  position: "absolute",
                  transform: [{ rotate: "-90deg" }, { translateX: 0 }],

                  width: 190,
                  right: 50,
                }}
              />
              <Text style={{ fontSize: 18, fontWeight: "900", color: "#fff" }}>
                15,00 TL
              </Text>
              <Text style={{ fontSize: 14, fontWeight: "700", color: "#fff" }}>
                HK-202300150
              </Text>
              <View style={styles.daire} />
            </View>
          </View>
        </View>
        {/* <View style={styles.cizgi} />
        <View style={styles.cardcontainer}>
          <Text style={styles.kupontextheader}>Yapı Sepeti Kuponları</Text>
          <View style={styles.card}>
            <View style={styles.cardleft}>
              <Text style={styles.textone}>Tüm Kategoriler</Text>
              <Text style={styles.textone}>
                100TL Üzeri Harcamalarınızda Geçerli
              </Text>
              <Text style={styles.textwo}>
                Geçerlilik Tarihi : 09.02.2023 - 09.02.2023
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
            <View style={[styles.cardRight, { backgroundColor: "#ff6000" }]}>
              <View
                style={{
                  borderStyle: "dashed",
                  borderWidth: 1,
                  borderColor: "green",
                  position: "absolute",
                  transform: [{ rotate: "-90deg" }, { translateX: 0 }],

                  width: 190,
                  right: 50,
                }}
              />
              <Text style={{ fontSize: 18, fontWeight: "900", color: "#fff" }}>
                15,00 TL
              </Text>
              <Text style={{ fontSize: 14, fontWeight: "700", color: "#fff" }}>
                HK-202300150
              </Text>
              <View style={styles.daire} />
            </View>
          </View>
        </View>
        <View style={styles.cizgi} />
        <View style={styles.cardcontainer}>
          <Text style={styles.kupontextheader}>Satıcı Kuponları</Text>
          <View style={styles.card}>
            <View style={styles.cardleft}>
              <Text style={styles.textone}>Tüm Kategoriler</Text>
              <Text style={styles.textone}>
                100TL Üzeri Harcamalarınızda Geçerli
              </Text>
              <Text style={styles.textwo}>
                Geçerlilik Tarihi : 09.02.2023 - 09.02.2023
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
                    width: 35,
                    height: 35,
                  }}
                />
                <Text>gün</Text>
              </View>
              <Text style={styles.alttext}>
                {" "}
                <Text style={{ color: "#ff6000", fontWeight: "bold" }}>
                  Alanşanslı
                </Text>{" "}
                satıcısının bazı kategorilerinde geçerlidir.
              </Text>
            </View>
            <View style={[styles.cardRight, { backgroundColor: "#fda13d" }]}>
              <View
                style={{
                  borderStyle: "dashed",
                  borderWidth: 1,
                  borderColor: "green",
                  position: "absolute",
                  transform: [{ rotate: "-90deg" }, { translateX: 0 }],

                  width: 190,
                  right: 50,
                }}
              />
              <Text style={{ fontSize: 18, fontWeight: "900", color: "#fff" }}>
                15,00 TL
              </Text>
              <View
                style={{
                  borderWidth: 1,
                  borderColor: "#fff",
                  padding: 5,
                  borderRadius: 10,
                  width: 100,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "700",
                    color: "#fff",
                    textAlign: "center",
                  }}
                >
                  Satıcının Ürünleri
                </Text>
              </View>
              <Text style={{ fontSize: 14, fontWeight: "700", color: "#fff" }}>
                HK-202300150
              </Text>
              <View style={styles.daire} />
            </View>
          </View>
        </View> */}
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
  },
  cardcontainer: {
    padding: 15,
  },
  card: {
    width: "100%",
    height: 190,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,

    elevation: 10,
    backgroundColor: "#fff",
    marginBottom: 20,
    borderRadius: 10,
    flexDirection: "row",
  },
  cizgi: {
    width: "100%",
    borderWidth: 1,
    borderColor: "lightgrey",
  },
  cardleft: {
    width: "60%",
    height: "100%",
    borderTopRightRadius: -10,
    padding: 10,
  },
  cardRight: {
    width: "40%",
    // backgroundColor: '#ff6000',
    height: "100%",
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  daire: {
    position: "absolute",
    top: 55,
    right: -65,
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
