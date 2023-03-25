import React from 'react';
import {Image, StyleSheet, View, Text, ScrollView} from 'react-native';
// import Swiper from 'react-native-swiper';

const Slider2 = () => {
  return (
    <View style={styles.sliderContainer}>
      <Text style={styles.headertext}>Keşfetmeye Başla</Text>
      <ScrollView
        pagingEnabled={false}
        horizontal
        style={{marginRight: 20}}
        showsHorizontalScrollIndicator={false}>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/extra.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
        </View>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/sepetteguldurenurunler_cover.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
        </View>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/sezonaozeldis.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
        </View>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/yenigelenler.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  sliderContainer: {
    width: '100%',
    marginTop: 20,
    marginLeft: 5,
    height: 250,
    justifyContent: 'center',
    marginBottom: 20,
  },
  slide: {
    width: 170,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.32,
    shadowRadius: 3.46,
    elevation: 9,
    margin: 10,
  },
  sliderImage: {
    height: 200,
    width: '100%',
    borderRadius: 8,
    margin: 10,
  },
  headertext: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 15,
  },
});

export default Slider2;
