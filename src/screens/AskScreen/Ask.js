/* eslint-disable react-native/no-inline-styles */
import React from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";

const Ask = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require("../../assets/icons/bıdı.png")}
        resizeMode="contain"
        style={{
          width: 150,
          height: 150,
        }}
      />
      <Text style={styles.text1}>Merhaba Ben Bıdı</Text>
      <Text style={styles.text2}>Size nasıl yardımcı olabilirim ?</Text>
      <TouchableOpacity style={styles.sorusorBtn}>
        <Text style={styles.textsoru}>Soru Sor</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop:20,
  },
  text1: {
    fontWeight: 'bold',
    fontSize: 22,
    color: 'black',
    margin: 5
  },
  text2: {
    fontSize: 16,
    margin: 5,
    color: 'black',
  },
  sorusorBtn: {
    marginTop: 15,
    borderRadius: 5,
    marginTop: 10,
    borderWidth: 1,
    padding: 5,
    width: '45%',
    height: 35,
    backgroundColor: '#ff6000',
    alignItems: 'center',
  },
  textsoru: {
    color: 'white',
    fontSize: 16,
  }
});

export default Ask;
