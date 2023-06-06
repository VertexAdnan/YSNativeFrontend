import React, { useContext } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { AuthContext } from "../../context/AuthContext";
import { useNavigation } from "@react-navigation/native";

const AccountScreen = () => {
  const { userInfo, logout, isLoading } = useContext(AuthContext);
  const navigation = useNavigation();

  const cikisyap = () => {
    // console.log("logout");
    navigation.navigate("Ana Sayfa");
    // logout();
  };

  const cikis = () => {
    // console.log("logout");
    navigation.navigate("Ana Sayfa");
    logout();
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.boxone}>
          <Image
            source={require("../../assets/icons/musteripaneli/ys_logo.png")}
            resizeMode="contain"
            style={{
              width: 120,
              height: 60,
            }}
          />
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "BildirimlerScreen",
              })
            }
            style={styles.boxoneright}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/zil.png")}
              resizeMode="contain"
              style={{
                width: 25,
                height: 25,
                marginRight: 20,
              }}
            />
            <View style={styles.ys}>
              <Text style={styles.ystext}>YS</Text>
            </View>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.boxtwo}
          onPress={() => {
            navigation.navigate("Ara");
          }}
        >
          <TextInput
            style={styles.input}
            placeholder="Ürün,Kategori,Marka,Satıcı"
            autoCapitalize="characters"
            placeholderTextColor={"grey"}
            numberOfLines={1}
          />
          <Image
            source={require("../../assets/icons/home/search.png")}
            resizeMode="contain"
            style={{
              width: 30,
              height: 30,
            }}
          />
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.body}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-start",
            flexWrap: "wrap",
            marginBottom: 20,
          }}
        >
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "AccountSetting",
              })
            }
            style={styles.bodycard}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/hesapayarlarim.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>Hesap Ayarlarım</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "SiparislerimScreen",
              })
            }
            style={styles.bodycard}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/siparislerim.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>Siparişlerim</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "IadelerimScreen",
              })
            }
            style={styles.bodycard}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/iadelerim.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>İadelerim</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "Takipettigimsatici",
              })
            }
            style={styles.bodycard}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/takipettigimmagazalar.png")}
              // resizeMode="contain"
              style={{
                width: 70,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>Takip Ettiğim Mağazalar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "SorularimScreen",
              })
            }
            style={styles.bodycard}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/sorularim.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>Sorularım</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "YorumlarimScreen",
              })
            }
            style={styles.bodycard}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/yorumlarim.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>Yorumlarım</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "KuponlarimScreen",
              })
            }
            style={styles.bodycard}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/kuponlarim.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>Kuponlarım</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "HarcaKazanScreen",
              })
            }
            style={styles.bodycard}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/harcakazan.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>Harca Kazan</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "TeslimatAdreslerimScreen",
              })
            }
            style={styles.bodycard}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/teslimatadreslerim.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>Teslimat Adreslerim</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "FaturaAdreslerimScreen",
              })
            }
            style={styles.bodycard}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/faturaadreslerim.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>Fatura Adreslerim</Text>
          </TouchableOpacity>

          {/* <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "BildirimlerScreen",
              })
            }
            style={[styles.bodycard, { backgroundColor: "#D13076" }]}
          >
            <Image
              source={require("../../assets/icons/account/Bildirimler.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>Bildirimler</Text>
          </TouchableOpacity> */}

          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "Yapisepetiakademi",
              })
            }
            style={styles.bodycard}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/akademi.png")}
              resizeMode="stretch"
              style={{
                width: 85,
                height: 85,
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={cikisyap} style={styles.bodycard}>
            {isLoading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Image
                source={require("../../assets/icons/musteripaneli/ys_icon.png")}
                resizeMode="contain"
                style={{
                  width: 50,
                  height: 50,
                }}
              />
            )}

            <Text style={styles.bodycardtext}>Alışverişe Devam Et</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={cikis} style={styles.bodycard}>
            {isLoading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Image
                source={require("../../assets/icons/logout2.png")}
                resizeMode="contain"
                style={{
                  width: 50,
                  height: 50,
                }}
              />
            )}

            <Text style={styles.bodycardtext}>Çıkış Yap</Text>
          </TouchableOpacity>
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
  card: {
    height: 120,
    backgroundColor: "#fff",
  },
  boxone: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingLeft: 10,
    paddingRight: 10,
  },
  boxoneright: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  boxtwo: {
    backgroundColor: "#fff",
    padding: 10,
    margin: 10,
    borderRadius: 10,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#95a99b",
    alignItems: "center",
    marginTop: 10,
    height: 40,
  },
  input: {
    fontSize: 14,
    height: "100%",
    padding: 0,
    flex: 1,
  },
  ys: {
    borderWidth: 1,
    borderColor: "#333333",
    borderRadius: 50,
    padding: 8,
  },
  ystext: {
    fontSize: 16,
    fontWeight: "bold",
  },
  body: {
    flex: 1,
    padding: 10,
  },
  bodycard: {
    width: "30%",
    height: 110,
    alignItems: "center",
    justifyContent: "flex-start",
    margin: 5,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.34,
    shadowRadius: 4.27,

    elevation: 10,
    backgroundColor: "#fff",
    padding: 10,
  },
  bodycardtext: {
    color: "#333333",
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    marginTop: 10,
  },
});

export default AccountScreen;
