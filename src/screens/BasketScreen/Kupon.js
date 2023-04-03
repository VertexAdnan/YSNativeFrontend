import {Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';

const Kupon = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.header}
      onPress={() =>
        navigation.navigate('Basket', {
          screen: 'KuponlarimScreen',
        })
      }>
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
  );
};

export default Kupon;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    alignSelf: 'center',
    borderRadius: 5,
    marginTop: 10,
  },
  kupontext: {
    color: '#ff3d4e',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
