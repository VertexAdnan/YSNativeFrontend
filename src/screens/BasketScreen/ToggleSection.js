import React from "react";
import { StyleSheet, Text, View } from "react-native";


const ToggleSection = () => {
  return (
    <View style={styles.toggleSection}>
      <View style={styles.section}>
        <Text style={styles.title}>Kargo</Text>
        <Text>+50,00 TL</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.title}>Ürünler</Text>
        <Text>+3700,00 TL</Text>
      </View>
      <View style={[styles.section, styles.kuponTitle]}>
        <Text style={styles.title}>Kupon</Text>
        <Text style={styles.kuponPrice}>-100,00 TL</Text>
      </View>
    </View>
  );
};

export default ToggleSection;

const styles = StyleSheet.create({
    toggleSection:{        
        flexDirection:'column',
        borderBottomWidth:1,
    },
    section:{
        flexDirection:'row',
        justifyContent:'space-between'
    },
    title:{
        fontWeight:'bold',
        fontSize: 16,
    },
    kuponTitle:{
        borderTopWidth:1,
        marginVertical:10,
    },
    kuponPrice:{
        color:'#33cc66',
    },
});
