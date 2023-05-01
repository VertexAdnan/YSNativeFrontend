import React, { useState, useEffect } from "react";
import { Image, StyleSheet, View } from "react-native";
import Swiper from "react-native-swiper";

const Reklam = () => {
  const [slider, setSlider] = useState([]);

  const slideApi = async () => {
    try {
      const response = await fetch(
        "https://webv2.yapisepeti.com.tr/template/getTripleBanner",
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
      <Swiper
        // autoplay
        removeClippedSubviews={false} // slayt bittiğimde titreme sorununu çöcer
        showsPagination={false} // sayfalandırma
        loop={false} // slaytın döngüsü devam eder
        horizontal={true} // dikey dönmesi
        height={200}
        activeDotColor="#FF6347"
      >
        {slider &&
          slider.map((item, index) => (
            <View key={index} style={styles.slide}>
              <Image
                // source={require("../../assets/image/home/kolayiade_1.webp")}
                source={{ uri: item.sm_banner }}
                resizeMode="stretch"
                style={styles.sliderImage}
                size={200}
              />
            </View>
          ))}

        {/* <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/info.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
            size={200}
          />
        </View>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/hizlikargo_3.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
            size={200}
          />
        </View> */}
      </Swiper>
    </View>
  );
};

const styles = StyleSheet.create({
  sliderContainer: {
    height: 200,
    width: "94%",
    justifyContent: "center",
    alignSelf: "center",
    borderRadius: 8,
    marginTop: 15,

    marginBottom: 40,
  },
  slide: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "transparent",
    borderRadius: 8,
  },
  sliderImage: {
    height: "100%",
    width: "100%",
    alignSelf: "center",
    borderRadius: 8,
  },
  aciklamalar: {
    position: "absolute",
    top: "10%",
    left: 20,
    width: 150,
  },
  info: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
  },
});

export default Reklam;
