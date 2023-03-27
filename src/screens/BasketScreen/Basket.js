import React from 'react';
import { SafeAreaView, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const Basket = () => {
  return (
    <SafeAreaView>     
      <TouchableOpacity style={styles.kuponBtn}>
        <Image
          source={require('../../assets/icons/sepet/kupon.png')}
          resizeMode="contain"
          style={{
            width: 25,
            height: 25,
            marginRight: 10,
          }}
        />
        <Text style={styles.kupontext}>Kupon Kullan</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  kuponBtn: {
    marginTop:10,
    marginHorizontal:10,
    backgroundColor: '#ffe',
    padding: 15,
    alignItems: 'flex-start',
    width: 375,
    borderRadius: 10,
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  kupontext: {
    fontSize: 16,
    color:'#f22f2a',
    fontWeight:'bold',
  },
});

export default Basket;
