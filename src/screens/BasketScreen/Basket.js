import React, { useState } from "react";
import { StyleSheet, ScrollView, View,SafeAreaView } from "react-native";
import BasketCard from "./BasketCard";

import Kupon from "./Kupon";
import TotalPrice from "./TotalPrice";

const Basket = () => {
  const [cargo, setCargo] = useState(false);
  const [toggle, setToggle] = useState(false);
 
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.basketContainer}>
        <Kupon />
        <BasketCard cargo={cargo} />
        <BasketCard cargo={!cargo} />
      </ScrollView>
      <View style={toggle ? styles.checkoutContainer : styles.checkoutContainer2}>       
        <TotalPrice toggle={toggle} setToggle={setToggle}/>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    
  },
  basketContainer: {
    flex: 0.60,
    flexDirection: "column",
    marginHorizontal: 5,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.32,
    shadowRadius: 3.46,  
  },
  checkoutContainer: {
    flex: 0.40,   
    borderWidth: 1,
    borderTopRightRadius:10,
    borderTopLeftRadius:10, 
  },
  checkoutContainer2: {
    flex: 0.15,   
    borderWidth: 1,
    // borderTopRightRadius:10,
    // borderTopLeftRadius:10, 
  },
});

export default Basket;
