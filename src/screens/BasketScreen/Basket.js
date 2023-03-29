import React from 'react';
import { SafeAreaView, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import BasketCard from '../../component/basket/BasketCard';

const Basket = () => {
  return (
    <ScrollView style={styles.container}>     
      <TouchableOpacity style={styles.kuponBtn}>
        <Image
          source={require('../../assets/icons/sepet/kupon.png')}
          resizeMode="contain"
          style={{
            width: 25,
            height: 25,
            marginRight: 10,
            tintColor: '#ff3d4e',
          }}
        />
        <Text style={styles.kupontext}>Kupon Kullan</Text>
      </TouchableOpacity>
      <BasketCard />
      <BasketCard />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container:{
    flex:1,
    flexDirection:'column',
    marginHorizontal:5,
    marginTop:10,
    backgroundColor:'white',

  },
  kuponBtn: {   
    backgroundColor: '#fff',
    padding: 10,
    alignItems: 'flex-start',
    borderRadius: 10,
    justifyContent: 'flex-start',
    flexDirection: 'row',
    borderColor:'red',
    borderWidth:1,
    borderColor: '#fda13d',
  },
  kupontext: {
    fontSize: 16,
    color:'#ff3d4e',
    fontWeight:'bold',
  },
});

export default Basket;
