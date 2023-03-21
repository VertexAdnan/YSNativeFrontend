import React from 'react';
import {View, StyleSheet, Text, ScrollView, Image} from 'react-native';

const Category = () => {
  return (
    <View style={styles.Container}>
      <ScrollView
        pagingEnabled={false}
        horizontal
        style={{marginRight: 20}}
        showsHorizontalScrollIndicator={false}>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, {backgroundColor: '#fda13d'}]}>
            <Image
              source={require('../../assets/icons/home/yapi_malzemeleri.png')}
              resizeMode="contain"
              style={{
                width: 35,
                height: 35,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Yapı Malzemeleri</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, {backgroundColor: '#e6e6'}]}>
            <Image
              source={require('../../assets/icons/home/ev_yasam.png')}
              resizeMode="contain"
              style={{
                width: 35,
                height: 35,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Ev & Yaşam</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, {backgroundColor: '#4abef7'}]}>
            <Image
              source={require('../../assets/icons/home/elektronik_beyaz_esya.png')}
              resizeMode="contain"
              style={{
                width: 35,
                height: 35,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Elektronik & Beyaz Eşya</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, {backgroundColor: '#fda'}]}>
            <Image
              source={require('../../assets/icons/home/aydinlatma_elektrik.png')}
              resizeMode="contain"
              style={{
                width: 45,
                height: 45,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Aydınlatma & Elektirik</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, {backgroundColor: '#fda13d'}]}>
            <Image
              source={require('../../assets/icons/home/hirdavat_oto.png')}
              resizeMode="contain"
              style={{
                width: 40,
                height: 40,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Hırdavat & Otomotiv</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, {backgroundColor: '#4abef7'}]}>
            <Image
              source={require('../../assets/icons/home/bahce_petshop.png')}
              resizeMode="contain"
              style={{
                width: 40,
                height: 40,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Bahçe & Pet Shop</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={[styles.card1, {backgroundColor: '#e23f78'}]}>
            <Image
              source={require('../../assets/icons/home/bahce_petshop.png')}
              resizeMode="contain"
              style={{
                width: 40,
                height: 40,
              }}
            />
          </View>
          <Text style={styles.categoryname}>Spor & Outdoor</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  Container: {
    width: '100%',
    marginTop: 10,
    marginLeft: 5,

    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 4,
    // },
    // shadowOpacity: 0.32,
    // shadowRadius: 5.46,
    // elevation: 9,
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContainer: {
    width: 100,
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
  },
  card1: {
    width: 70,
    height: 70,
    margin: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryname: {
    textAlign: 'center',
  },
});

export default Category;
