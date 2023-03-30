import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Home from '../screens/HomeScreen/Home';
import LoginScreen from '../screens/Login/LoginScreen';
import YapiSepetiextra from '../screens/HomeScreen/YapiSepetiextra';
import Sezonaozel from '../screens/HomeScreen/Sezonaozel';
import Septtegulduren from '../screens/HomeScreen/Septtegulduren';
import Haftanınfavorileri from '../screens/HomeScreen/Haftanınfavorileri';
import AccountScreen from '../screens/Login/AccountScreen';
import AccountSetting from '../screens/AccountScreen/AccountSetting';

const HomeStack = createNativeStackNavigator();

const HomeStackScreen = () => {
  return (
    <HomeStack.Navigator screenOptions={{headerShown: false}}>
      <HomeStack.Screen name="Ana Sayfa" component={Home} />
      <HomeStack.Screen name="Login" component={LoginScreen} />
      <HomeStack.Screen name="Account" component={AccountScreen} />
      <HomeStack.Screen name="AccountSetting" component={AccountSetting} />
      <HomeStack.Screen name="YapiSepetiextra" component={YapiSepetiextra} />
      <HomeStack.Screen name="Sezonaozel" component={Sezonaozel} />
      <HomeStack.Screen name="Septtegulduren" component={Septtegulduren} />
      <HomeStack.Screen
        name="Haftanınfavorileri"
        component={Haftanınfavorileri}
      />
    </HomeStack.Navigator>
  );
};

export default HomeStackScreen;
