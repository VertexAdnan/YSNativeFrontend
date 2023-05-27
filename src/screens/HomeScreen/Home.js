import React, { useState, useContext, useEffect } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import Header from "../../component/home/Header";
import Category from "../../component/home/Category";
import Slider from "../../component/home/Slider";
import Slider2 from "../../component/home/Slider2";
import Offer from "../../component/home/Offer";
import Reklam from "../../component/home/Reklam";
import Teknolojik from "../../component/home/Teknolojik";
import CategoryOffer from "../../component/home/CategoryOffer";
import Footyer from "../../component/home/Footyer";
import { AuthContext } from "../../context/AuthContext";

const Home = ({navigation}) => {
  const { userInfo } = useContext(AuthContext);
  const [stickyTop, setStickyTop] = useState(0);
  const handleScroll = (event) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setStickyTop(Math.max(0, offsetY));
  };

  const [homecategory, setHomecategory] = useState([]);

  const homecategoryApi = async () => {
    try {
      const response = await fetch(
        "https://webv2.yapisepeti.com.tr/template/getHomeCategories",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      const result = await response.json();

      if (result) {
        const mappedData = Object.keys(result).map((key) => {
          return {
            id: key,
            ...result[key],
          };
        });
        setHomecategory(mappedData);
      } else {
        setHomecategory([]);
      }
    } catch (error) {
      console.log("homecategoryApi " + error);
    }
  };


  useEffect(() => {
    homecategoryApi();
  }, []);



  return (
    <SafeAreaView style={styles.container}>
      {stickyTop > 4 && (
        <View style={styles.stickyElement}>
          <TouchableOpacity style={styles.boxtwo}
           onPress={() => {
            navigation.navigate("Ara")
          }}
          >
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
          </TouchableOpacity>
        </View>
      )}
      <ScrollView
        scrollEventThrottle={16}
        style={styles.scroll}
        onScroll={handleScroll}
      >
        {stickyTop < 4 && <Header />}
        <Category />
        <Slider />
        <Slider2 />
        <Offer title="Süper Fiyat" type="topsold" secondScroll={false} />
        <Reklam />
        <Offer
          title="İndirimli Ürünler"
          type="discounted"
          secondScroll={false}
        />
        <Offer
          title="İlgini Çekebilecek Ürünler"
          type="mostviewed"
          secondScroll={false}
        />
        <Teknolojik />
        <Offer title="Keşfetmeye Başla" type="" secondScroll={false} />
        {homecategory &&
          homecategory.map((item, index) => (
            <CategoryOffer
              key={index}
              image={{ uri: item.banner }}
              products={item.products}
            />
          ))}

        <View style={styles.cizgi} />
        <Footyer visible={true} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flex: 1,
  },
  scroll: {
    marginBottom: 10,
  },
  cizgi: {
    borderBottomWidth: 2,
    marginTop: 40,
    marginBottom: 30,
    borderColor: "darkgrey",
  },
  boxtwo: {
    backgroundColor: "#fff",
    padding: 0,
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
    width: "85%",
    fontSize: 14,
    height: "100%",
  },
  stickyElement: {
    backgroundColor: "white",
    zIndex: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.27,
    shadowRadius: 2.65,
    elevation: 6,
  },
});

export default Home;
