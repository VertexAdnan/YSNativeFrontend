import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import BasketCard from '../../component/basket/BasketCard';
import Checkout from '../../component/basket/Checkout';
import Kupon from '../../component/basket/Kupon';

const Basket = () => {
  return (
    <ScrollView style={styles.container}>
      <Kupon />
      <BasketCard />
      <BasketCard />
      <Checkout/>      
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    marginHorizontal: 5,
    marginTop: 10,
    backgroundColor: 'white',
  },
});

export default Basket;
