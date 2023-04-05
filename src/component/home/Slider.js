import React, {useEffect, useState} from 'react';
import {Image, StyleSheet, View, Text, ScrollView} from 'react-native';
import Swiper from 'react-native-swiper';

const Slider = () => {
  const [slider, setSlider] = useState([]);

  const slideApi = async () => {
    try {
      const response = await fetch(
        'https://yapisepeti.com.tr/yapi/api/service/slider',
        {
          method: 'GET',
          headers: {
            Accept  : 'application/json',
            'Content-Type': 'application/json',
          },
        },
      );
      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      const result = await response.json();
      if (result) {
        setSlider(result.web);
      } else {
        setSlider([]);
      }
    } catch (error) {
      console.log('SLİDER' + error);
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
        activeDotColor="#FF6347">
        {slider &&
          slider.map((item, index) => (
            <View style={styles.slide} key={index} >
              <Image
                source={{
                  uri: 'https://cdn.yapisepeti.com.tr/image/enlarge/sliders/641048ad3a9ab_1450x770_mobil_bahcemakinesi.webp',
                }}
                // source={require('../../assets/image/deneme.webp')}
                resizeMode="stretch"
                style={styles.sliderImage}
                size={200}
              />
            </View>
          ))}
      </Swiper>
    </View>
  );
};

const styles = StyleSheet.create({
  sliderContainer: {
    height: 200,
    width: '94%',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 8,
    marginTop: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,
    elevation: 11,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderRadius: 8,
  },
  sliderImage: {
    height: '100%',
    width: '100%',
    alignSelf: 'center',
    borderRadius: 8,
  },
  aciklamalar: {
    position: 'absolute',
    top: '10%',
    left: 20,
    width: 150,
  },
  info: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default Slider;
