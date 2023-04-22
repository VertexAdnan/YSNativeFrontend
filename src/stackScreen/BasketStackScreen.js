import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Basket from '../screens/BasketScreen/Basket';
import KuponlarimScreen from '../screens/AccountScreen/KuponlarimScreen';
import PayScreen from '../screens/BasketScreen/PayScreen';


const BasketStack = createNativeStackNavigator();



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


