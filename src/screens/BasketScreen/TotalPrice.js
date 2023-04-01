import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import ToggleSection from "./ToggleSection";

const TotalPrice = ({toggle, setToggle}) => {
  
  return (
    <SafeAreaView style={styles.container}>
      {toggle && <ToggleSection />}
      <View style={styles.subcontainer}>
        <View style={styles.leftSide}>
          <Text style={styles.detailText}>Sipariş Detayı</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.totalPrice}>3600,00 TL</Text>
            <TouchableOpacity onPress={() => setToggle(!toggle)}>
              {!toggle ? (
                <Image
                  source={require("../../assets/icons/nokta.webp")}
                  style={styles.downImg}
                />
              ) : (
                <Image
                  source={require("../../assets/icons/nokta.webp")}
                  style={styles.downImg}
                />
              )}
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.rightSide}>
          <TouchableOpacity>
            <Text style={styles.completedOrderText}>Alışverişi Tamamla</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TotalPrice;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    flexDirection: "column",
    margin: 10,  
  },
  subcontainer:{
    flexDirection:'row',
      
  },
  leftSide: {
    flex: 0.5,
    justifyContent: "flex-start",
  },
  detailText: {
    color: "#ff3d4e",
    fontSize: 16,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
  },
  downImg: {
    tintColor: "#f22f2a",
    width: 10,
    height: 10,
    marginLeft: 5,
  },
  rightSide: {
    flex: 0.5,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ff6000",
    borderRadius: 10,
    paddingHorizontal: 5,
  },
  completedOrderText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
});
