import React from 'react';
import {View, StyleSheet, SafeAreaView, ScrollView} from 'react-native';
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
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scroll}>
        <Header />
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
        <Footyer />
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
});

export default Home;
