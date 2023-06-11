import * as React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Basket from "../screens/BasketScreen/Basket";
import KuponlarimScreen from "../screens/AccountScreen/KuponlarimScreen";
import PayScreen from "../screens/BasketScreen/PayScreen";
import ProductDetail from "../screens/CategoryScreen/ProductDetail";
import LoginScreen from "../screens/Login/LoginScreen";
import FaturaAdreslerimScreen from "../screens/AccountScreen/FaturaAdreslerimScreen";
import TeslimatAdreslerimScreen from "../screens/AccountScreen/TeslimatAdreslerimScreen";

const BasketStack = createNativeStackNavigator();

const BasketStackScreen = () => {
  return (
    <BasketStack.Navigator screenOptions={{ headerShown: false }}>
      <BasketStack.Screen name="Sepetim" component={Basket} />
      <BasketStack.Screen
        name="KuponlarimScreen"
        component={KuponlarimScreen}
      />
      <BasketStack.Screen name="PayScreen" component={PayScreen} />
      <BasketStack.Screen name="Urun Detayı" component={ProductDetail} />
      <BasketStack.Screen name="Login" component={LoginScreen} />
      <BasketStack.Screen
        name="FaturaAdreslerimScreen"
        component={FaturaAdreslerimScreen}
      />
      <BasketStack.Screen
        name="TeslimatAdreslerimScreen"
        component={TeslimatAdreslerimScreen}
      />
    </BasketStack.Navigator>
  );
};

export default BasketStackScreen;
