/* eslint-disable react-native/no-inline-styles */
import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TextInput,
} from 'react-native';
import Header from '../../component/home/Header';
import Category from '../../component/home/Category';
import Slider from '../../component/home/Slider';
import Slider2 from '../../component/home/Slider2';
import Offer from '../../component/home/Offer';
import Reklam from '../../component/home/Reklam';
import Teknolojik from '../../component/home/Teknolojik';
import CategoryOffer from '../../component/home/CategoryOffer';
import Footyer from '../../component/home/Footyer';

const Home = () => {
  const [stickyTop, setStickyTop] = useState(0);
  const handleScroll = event => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setStickyTop(Math.max(0, offsetY));
  };
  return (
    <SafeAreaView style={styles.container}>
      {stickyTop > 5 && (
        <View style={[styles.stickyElement, {top: 40}]}>
          <View style={styles.boxtwo}>
            <Image
              source={require('../../assets/icons/home/search.png')}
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
              placeholderTextColor={'grey'}
              numberOfLines={1}
            />
          </View>
        </View>
      )}
      <ScrollView style={styles.scroll} onScroll={handleScroll}>
        {stickyTop < 5 && <Header />}
        <Category />
        <Slider />
        <Slider2 />
        <Offer title="Süper Fiyat" secondScroll={false} />
        <Reklam />
        <Offer title="İndirimli Ürünler" secondScroll={false} />
        <Offer title="İlgini Çekebilecek Ürünler" econdScroll={false} />
        <Teknolojik />
        <Offer title="Keşfetmeye Başla" secondScroll={true} />
        <CategoryOffer
          image={require('../../assets/image/home/category1.webp')}
        />
        <CategoryOffer
          image={require('../../assets/image/home/evyasam.webp')}
        />
        <CategoryOffer
          image={require('../../assets/image/home/hirdavat.webp')}
        />
        <CategoryOffer
          image={require('../../assets/image/home/yapimalzemeleri.webp')}
        />
        <CategoryOffer
          image={require('../../assets/image/home/petshop.webp')}
        />
        <CategoryOffer
          image={require('../../assets/image/home/aydinlatmaurunleri.webp')}
        />
        <CategoryOffer image={require('../../assets/image/home/bahce.webp')} />
        <CategoryOffer
          image={require('../../assets/image/home/elektornikurunler.webp')}
        />
        <View style={styles.cizgi} />
        <Footyer visible={true} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flex: 1,
  },
  scroll: {
    marginBottom: 10,
  },
  cizgi: {
    borderBottomWidth: 2,
    marginTop: 40,
    marginBottom: 30,
    borderColor: 'darkgrey',
  },
  boxtwo: {
    backgroundColor: '#fff',
    padding: 5,
    margin: 10,
    borderRadius: 10,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#95a99b',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    alignItems: 'center',
    marginTop: 10,
  },
  input: {
    width: '85%',
    fontSize: 16,
    height: '100%',
  },
  stickyElement: {
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: 'white',
    zIndex: 2,
    shadowColor: '#000',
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
