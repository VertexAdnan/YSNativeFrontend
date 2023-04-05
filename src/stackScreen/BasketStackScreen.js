import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Basket from '../screens/BasketScreen/Basket';
import KuponlarimScreen from '../screens/AccountScreen/KuponlarimScreen';
import PayScreen from '../screens/BasketScreen/PayScreen';
import {
  StyleSheet
} from 'react-native';


const BasketStack = createNativeStackNavigator();

function LogoTitle() {
  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      colors={["#fda13d", "#ff3d4e"]}
      style={styles.linearGradient}
    >
      <Text style={styles.buttonText}>Sepetim (2 Ürün)</Text>
    </LinearGradient>
  );
}

const BasketStackScreen = () => {
  return (
    <BasketStack.Navigator screenOptions={{headerShown: false}}>
      <BasketStack.Screen
        name="Sepetim"
        component={Basket}
      
      />
       <BasketStack.Screen
        name="KuponlarimScreen"
        component={KuponlarimScreen}
      
      />
        <BasketStack.Screen
        name="PayScreen"
        component={PayScreen}
      
      />
    </BasketStack.Navigator>
  );
};

export default BasketStackScreen;
const styles = StyleSheet.create({
  linearGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 60,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    // margin: 15,
    color: "#ffffff",
    backgroundColor: "transparent",
  },
});
