import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import Swiper from 'react-native-swiper';

const Reklam = () => {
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
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/kolayiade_1.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
            size={200}
          />
        </View>
        <View style={styles.slide}>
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
        </View>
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
    marginBottom: 40,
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

export default Reklam;
