import React, { useRef, useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Stars from "react-native-stars";
import Coupon from "./Coupon";

const Card = ({ page, setKampanyamodal }) => {
  return (
    <View style={styles.card}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "flex-start",
            justifyContent: "flex-start",
          }}
        >
          <Image
            source={require("../../assets/image/home/superfiyat1.jpeg")}
            style={{
              width: 70,
              height: 70,
              marginRight: 10,
              borderRadius: 50,
            }}
            resizeMode="stretch"
          />
          <View>
            <Text
              style={{
                color: "#333333",
                fontSize: 16,
                fontWeight: "600",
              }}
            >
              HIRDAVAT LİNE
            </Text>
            <View style={styles.star}>
              <Stars
                default={3}
                count={5}
                half={false}
                starSize={50}
                disabled={true}
                fullStar={
                  <Image
                    source={require("../../assets/icons/star.png")}
                    resizeMode="stretch"
                    style={[styles.starIcon, { tintColor: "#d8b806" }]}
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
              <Text
                style={{
                  color: "#333333",
                  fontSize: 18,
                  fontWeight: "700",
                }}
              >
                5
              </Text>
            </View>
          </View>
        </View>
        <Image
          source={require("../../assets/icons/next.png")}
          resizeMode="stretch"
          style={{
            width: 30,
            height: 30,
            tintColor: "#333333",
          }}
        />
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginTop: 20,
        }}
      >
        <LinearGradient
          colors={["#Ff8431", "#ff3d4e"]}
          style={styles.buttongradient}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
        >
          <TouchableOpacity>
            <Text style={styles.btntext}>Satıcının Ürünleri</Text>
          </TouchableOpacity>
        </LinearGradient>
        <LinearGradient
          colors={["#BC2DFF", "#992DFF"]}
          style={styles.buttongradient}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
        >
          <TouchableOpacity onPress={() => setKampanyamodal(true)}>
            <Text style={styles.btntext}>Kampanyaları</Text>
          </TouchableOpacity>
        </LinearGradient>
        {page === 1 ? (
          <LinearGradient
            colors={["#Ff4242", "#D90000"]}
            style={styles.buttongradient}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <TouchableOpacity>
              <Text style={styles.btntext}>Takibi Bırak</Text>
            </TouchableOpacity>
          </LinearGradient>
        ) : (
          <LinearGradient
            colors={["#FF2EE1", "#CE2EC6"]}
            style={styles.buttongradient}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <Image
              source={require("../../assets/icons/musteripaneli/favorilerim.png")}
              style={{
                width: 15,
                height: 15,
                marginRight: 5,
                tintColor: "#fff",
              }}
              resizeMode="stretch"
            />
            <TouchableOpacity>
              <Text style={styles.btntext}>Takip Et</Text>
            </TouchableOpacity>
          </LinearGradient>
        )}
      </View>
    </View>
  );
};

const Takipettigimsatici = ({ navigation }) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [kampanyaModal, setKampanyamodal] = useState(false);
  const scrollViewRef = useRef(null);
  const [categories, setCategories] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const getAllcategories = async () => {
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/getCategoriesMain`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result) {
        setCategories(result);
      }
    } catch (error) {
      console.log("CATEGORY  " + error);
    }
  };

  useEffect(() => {
    getAllcategories();
  }, []);

  const handlePrevButton = () => {
    if (selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
      scrollViewRef.current?.scrollTo({
        x: selectedIndex * 120 - 120,
        y: 0,
        animated: true,
      });
    }
  };

  const handleNextButton = () => {
    if (selectedIndex < categories.length - 1) {
      setSelectedIndex(selectedIndex + 1);
      scrollViewRef.current?.scrollTo({
        x: selectedIndex * 120 + 120,
        y: 0,
        animated: true,
      });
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
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.iconcontainer}
        >
          <Image
            source={require("../../assets/icons/newleft.png")}
            style={styles.newlefticon}
          />
        </TouchableOpacity>
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
          Takip Ettiğim Mağazalar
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
              Takip Ettiklerim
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
              Takip Etmediklerim
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <View style={styles.searchbar}>
        <TextInput
          // style={styles.input}
          style={{ width: "80%" }}
          placeholder="Satıcı Adı"
          autoCapitalize="sentences"
          autoCorrect={true}
          placeholderTextColor={"grey"}
          numberOfLines={1}
          onChangeText={(text) => setSearch(text)}
          value={search}
        />
        <Image
          source={require("../../assets/icons/search.png")}
          resizeMode="stretch"
          style={{
            width: 20,
            height: 20,
            marginRight: 5,
            tintColor: "grey",
          }}
        />
      </View>
      <ScrollView
        style={{
          flex: 1,
          marginBottom: 10,
        }}
      >
        <View style={{ marginBottom: 50, padding: 10 }}>
          <Card page={page} setKampanyamodal={setKampanyamodal} />
          <Card page={page} setKampanyamodal={setKampanyamodal} />
        </View>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={kampanyaModal}
        onRequestClose={() => {
          setKampanyamodal(!kampanyaModal);
        }}
      >
        <SafeAreaView style={styles.container}>
          <LinearGradient
            colors={["#fda13d", "#ff3d4e"]}
            style={styles.gradient}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <TouchableOpacity
              onPress={() => setKampanyamodal(!kampanyaModal)}
              style={styles.iconcontainer}
            >
              <Image
                source={require("../../assets/icons/newleft.png")}
                style={styles.newlefticon}
              />
            </TouchableOpacity>
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
              Mağaza Kampanyanları
            </Text>
            <Text></Text>
          </LinearGradient>
          <ScrollView
            style={{
              flex: 1,
              marginBottom: 10,
            }}
          >
            <View style={{ marginBottom: 20 }}>
              <View
                style={{
                  width: "100%",
                  height: 90,
                  borderBottomWidth: 1,
                  borderColor: "lightgrey",
                  marginTop: 10,
                }}
              >
                <ScrollView
                  pagingEnabled={false}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                >
                  <Image
                    source={require("../../assets/image/category/avantajliodeme.png")}
                    resizeMode="stretch"
                    style={{
                      width: 120,
                      height: 70,
                      margin: 5,
                    }}
                  />
                  <Image
                    source={require("../../assets/image/category/hizlikargo.png")}
                    resizeMode="stretch"
                    style={{
                      width: 120,
                      height: 70,
                      margin: 5,
                    }}
                  />
                  <Image
                    source={require("../../assets/image/category/superindirim.png")}
                    resizeMode="stretch"
                    style={{
                      width: 120,
                      height: 80,
                      margin: 5,
                    }}
                  />
                </ScrollView>
              </View>
              <View style={styles.ickategori}>
                <TouchableOpacity onPress={handlePrevButton}>
                  <Image
                    source={require("../../assets/icons/back.png")}
                    resizeMode="contain"
                    style={{
                      width: 25,
                      height: 25,
                      marginRight: 5,
                    }}
                  />
                </TouchableOpacity>
                <ScrollView
                  pagingEnabled={false}
                  horizontal
                  ref={scrollViewRef}
                  showsHorizontalScrollIndicator={false}
                >
                  {categories.map((category, index) => (
                    <TouchableOpacity
                      onPress={() => filtered(category.category_id, 1)}
                      key={index}
                      style={styles.ickategoricard}
                    >
                      <Text>{category.name}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
                <TouchableOpacity onPress={handleNextButton}>
                  <Image
                    source={require("../../assets/icons/next.png")}
                    resizeMode="contain"
                    style={{
                      width: 25,
                      height: 25,
                      marginLeft: 5,
                    }}
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.cardtwo}>
                <Coupon />
              </View>
              <View style={styles.cardtwo}>
                <Coupon />
              </View>
              <View style={styles.cardtwo}>
                <Coupon />
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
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
    justifyContent: "space-between",
    padding: 10,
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
  secondgradient: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },
  thirdgradient: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    borderRadius: 10,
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
  searchbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    padding: 10,
    borderColor: "lightgrey",
    borderRadius: 15,
    width: "95%",
    margin: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,

    elevation: 6,
    backgroundColor: "#fff",
  },
  card: {
    width: "100%",
    minHeight: 100,
    padding: 15,
    borderRadius: 15,
    // flexDirection: "row",
    // alignItems: "flex-start",
    // justifyContent: "space-between",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,

    elevation: 6,
    backgroundColor: "#fff",
  },
  cardtwo: {
    width: "95%",
    // backgroundColor: "#fff",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,

    elevation: 6,
    margin: 10,
  },
  star: {
    flexDirection: "row",
    marginTop: 10,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  starIcon: {
    tintColor: "grey",
    width: 20,
    height: 20,
    marginRight: 5,
  },
  buttongradient: {
    padding: 10,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  btntext: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  ickategori: {
    marginTop: 5,
    width: "100%",
    height: 70,
    backgroundColor: "#fff",
    padding: 10,
    alignItems: "center",
    justifyContent: "space-around",
    flexDirection: "row",
  },
  ickategoricard: {
    // width: 150,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "lightgrey",
    borderRadius: 10,
    marginRight: 10,
    padding: 10,
  },
});

export default Takipettigimsatici;
