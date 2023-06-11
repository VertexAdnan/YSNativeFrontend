import React, { useState, useEffect } from "react";
import { Image, StyleSheet, View, Text } from "react-native";
import Swiper from "react-native-swiper";

const Teknolojik = () => {
  const [slider, setSlider] = useState([]);

  const slideApi = async () => {
    try {
      const response = await fetch(
        "https://webv2.yapisepeti.com.tr/template/getSixBanners",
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
// console.log(result)
      if (result) {
        setSlider(result);
      } else {
        setSlider([]);
      }
    } catch (error) {
      console.log("SLİDER " + error);
    }
  };

  useEffect(() => {
    slideApi();
  }, []);
  return (
    <View style={styles.sliderContainer}>
      <Text style={styles.headertext}>Teknoloji Ürünleri</Text>
      <Swiper
        // autoplay
        removeClippedSubviews={false} // slayt bittiğimde titreme sorununu çöcer
        showsPagination={true} // sayfalandırma
        loop={true} // slaytın döngüsü devam eder
        horizontal={true} // dikey dönmesi
        height={200}
        activeDotColor="#FF6347"
        // activeDotColor="#ff6000"
        paginationStyle={{ position: "absolute", bottom: 5 }}
    
      >
        {slider &&
          slider.map((item, index) => (
            <View key={index} style={styles.slide}>
              <Image
                source={{ uri: item.banner }}
                resizeMode="contain"
                style={styles.sliderImage}
                size={200}
              />
              {/* <View style={styles.info}>
                <Text style={styles.infotext}>Yazıcı Tarayıcı Barkod</Text>
              </View> */}
            </View>
          ))}
      </Swiper>
    </View>
  );
};

const styles = StyleSheet.create({
  sliderContainer: {
    height: 250,
    width: "96%",
    justifyContent: "center",
    alignSelf: "center",
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 10,
  },
  slide: {
    // flex: 1,
    justifyContent: "center",
    backgroundColor: "transparent",
    borderRadius: 8,
    margin: 10,
    // width: 300
  },
  sliderImage: {
    height: "100%",
    width: "100%",
    alignSelf: "center",
    borderRadius: 10,
  },
  aciklamalar: {
    position: "absolute",
    top: "10%",
    left: 20,
    width: 150,
  },
  info: {
    position: "absolute",
    top: "25%",
    left: 15,
    width: 100,
  },
  infotext: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "bold",
  },
  headertext: {
    marginBottom: 5,
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
  },
});

export default Teknolojik;
