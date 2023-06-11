import React, { useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import Swiper from "react-native-swiper";

const Slider = () => {
  const [slider, setSlider] = useState([]);

  const slideApi = async () => {
    try {
      const response = await fetch(
        "https://webv2.yapisepeti.com.tr/template/getSliders",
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
            <ImageBackground
              source={{
                uri: item.data.slider,
              }}
              resizeMode="stretch"
              style={styles.slide}
              key={index}
              imageStyle={{ borderRadius: 10 }}
            >
              <Text
                style={{
                  color: item.data.titlefirst_color,
                  fontSize: item.data.titlesecond_fontsize,
                  fontWeight: "bold",
                  width: "50%",
                }}
              >
                {item.title}
              </Text>
              <Text
                style={{
                  color: item.data.titlesecond_color,
                  fontSize: item.data.titlefirst_fontsize,
                  fontWeight: "bold",
                  width: "50%",
                }}
              >
                {item.data.titlefirst}
              </Text>
              <Text
                style={{
                  color: item.data.titlesecond_color,
                  fontSize: item.data.titlefirst_fontsize,
                  fontWeight: "bold",
                  width: "50%",
                }}
              >
                {item.data.titlesecond}
              </Text>
              <TouchableOpacity style={styles.button}>
                <Text style={{ color: "#333333", fontSize: 14 }}>
                  {item.data.button_name}
                </Text>
                <Image
                  source={require("../../assets/icons/right.png")}
                  resizeMode="stretch"
                  style={styles.buttonicon}
                />
              </TouchableOpacity>
            </ImageBackground>
          ))}

        {/* {slider &&
          slider.map((item, index) => (
            <View style={styles.slide} key={index}>
              <Image
                source={{
                  uri: item.data.slider,
                }}
                resizeMode="stretch"
                style={styles.sliderImage}
                size={200}
              />
            </View>
          ))} */}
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
  },
  slide: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "transparent",
    borderRadius: 10,
    padding: 10,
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
  title: {
    color: "#fff",
  },
  button: {
    backgroundColor: "#fff",
    padding: 10,
    width: "40%",
    borderRadius: 10,
    marginTop: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  buttonicon: {
    width: 25,
    height: 25,
  },
});

export default Slider;
