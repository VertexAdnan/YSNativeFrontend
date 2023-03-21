import React from 'react';
import {View, StyleSheet, SafeAreaView, ScrollView} from 'react-native';
import Header from '../../component/home/Header';
import Category from '../../component/home/Category';
import Slider from '../../component/home/Slider';
import Slider2 from '../../component/home/Slider2';

const Home = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scroll}>
      
        <Header />
        <Category />
        <Slider />
        <Slider2 />
   
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flex: 1,
  },
  scroll:{
    marginBottom:10
  }
});

export default Home;
