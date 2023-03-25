import React from 'react';
import {Image, StyleSheet, View, Text} from 'react-native';
import Swiper from 'react-native-swiper';

const Teknolojik = () => {
  return (
    <View style={styles.sliderContainer}>
      <Text style={styles.headertext}>Teknoloji Ürünleri</Text>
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
            source={require('../../assets/image/home/teknoloji1.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
            size={200}
          />
          <View style={styles.info}>
            <Text style={styles.infotext}>Yazıcı Tarayıcı Barkod</Text>
          </View>
        </View>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/teknoloji2.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
            size={200}
          />
          <View style={styles.info}>
            <Text style={styles.infotext}>Yazıcı Sarf ve Yedek Parça</Text>
          </View>
        </View>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/teknoloji3.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
            size={200}
          />
          <View style={styles.info}>
            <Text style={styles.infotext}>Bilgisyar Network</Text>
          </View>
        </View>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/teknoloji4.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
            size={200}
          />
          <View style={styles.info}>
            <Text style={styles.infotext}>Bilgisyar Bileşenleri</Text>
          </View>
        </View>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/teknoloji5.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
            size={200}
          />
          <View style={styles.info}>
            <Text style={styles.infotext}>Aksesuar Yedek Parça</Text>
          </View>
        </View>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/teknoloji6.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
            size={200}
          />
          <View style={styles.info}>
            <Text style={styles.infotext}>Çevre Birimleri</Text>
          </View>
        </View>
      </Swiper>
    </View>
  );
};

const styles = StyleSheet.create({
  sliderContainer: {
    height: 250,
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
    marginRight:10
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
    position:"absolute",
    top:"25%",
    left:15,
    width:100
  },
  infotext:{
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  headertext: {
    marginBottom: 20,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#252525',
  },
});

export default Teknolojik;
