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
    console.log("logout")
    navigation.navigate("Ana Sayfa");
     logout();
   
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.boxone}>
          <Image
            source={require("../../assets/icons/home/yapisepetilogo.png")}
            resizeMode="contain"
            style={{
              width: 120,
              height: 60,
            }}
          />
          <View style={styles.boxoneright}>
            <Image
              source={require("../../assets/icons/account/bildirim.png")}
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
          </View>
        </View>
        <View style={styles.boxtwo}>
          <Image
            source={require("../../assets/icons/home/search.png")}
            resizeMode="contain"
            style={{
              width: 30,
              height: 30,
            }}
          />
          <TextInput
            style={styles.input}
            placeholder="Ürün,kategori veya mağaza ara"
            autoCapitalize="characters"
            placeholderTextColor={"grey"}
            numberOfLines={1}
          />
        </View>
      </View>
      <ScrollView style={styles.body}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-start",
            flexWrap: "wrap",
          }}
        >
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "AccountSetting",
              })
            }
            style={[styles.bodycard, { backgroundColor: "#F7D359" }]}
          >
            <Image
              source={require("../../assets/icons/account/hesap.png")}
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
            style={[styles.bodycard, { backgroundColor: "#D1AF94" }]}
          >
            <Image
              source={require("../../assets/icons/account/Siparislerim.png")}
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
            style={[styles.bodycard, { backgroundColor: "#BC8EBF" }]}
          >
            <Image
              source={require("../../assets/icons/account/iadelerim.png")}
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
                screen: "SorularimScreen",
              })
            }
            style={[styles.bodycard, { backgroundColor: "#97D5E0" }]}
          >
            <Image
              source={require("../../assets/icons/account/Sorularim.png")}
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
                screen: "FaturaAdreslerimScreen",
              })
            }
            style={[styles.bodycard, { backgroundColor: "#51506F" }]}
          >
            <Image
              source={require("../../assets/icons/account/fatura.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
              }}
            />
            <Text style={styles.bodycardtext}>Fatura Adreslerim</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Home", {
                screen: "TeslimatAdreslerimScreen",
              })
            }
            style={[styles.bodycard, { backgroundColor: "#88B14B" }]}
          >
            <Image
              source={require("../../assets/icons/account/teslimat.png")}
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
                screen: "YorumlarimScreen",
              })
            }
            style={[styles.bodycard, { backgroundColor: "#B79186" }]}
          >
            <Image
              source={require("../../assets/icons/account/Yorumlarim.png")}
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
            style={[styles.bodycard, { backgroundColor: "#3F666B" }]}
          >
            <Image
              source={require("../../assets/icons/account/Kuponlarim.png")}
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
            style={[styles.bodycard, { backgroundColor: "#Ff9698" }]}
          >
            <Image
              source={require("../../assets/icons/account/loyalty.png")}
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
                tintColor: "#fff",
              }}
            />
            <Text style={styles.bodycardtext}>Harca Kazan</Text>
          </TouchableOpacity>
          <TouchableOpacity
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
          </TouchableOpacity>
          <TouchableOpacity
            onPress={cikisyap}
            style={[styles.bodycard, { backgroundColor: "#EF562D" }]}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Image
                source={require("../../assets/icons/account/Cikis.png")}
                resizeMode="contain"
                style={{
                  width: 50,
                  height: 50,
                }}
              />
            )}

            <Text style={styles.bodycardtext}>Çıkış</Text>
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
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.27,
    shadowRadius: 2.65,
    elevation: 6,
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
    padding: 5,
    margin: 10,
    borderRadius: 10,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#95a99b",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    alignItems: "center",
    marginTop: 10,
  },
  input: {
    width: "85%",
    fontSize: 16,
    height: "100%",
  },
  ys: {
    borderWidth: 2,
    borderColor: "#252525",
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
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    margin: 5,
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.34,
    shadowRadius: 4.27,

    elevation: 10,
  },
  bodycardtext: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
  },
});

export default AccountScreen;
