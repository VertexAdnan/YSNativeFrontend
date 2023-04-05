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
import SiparislerimScreen from '../screens/AccountScreen/SiparislerimScreen';
import IadelerimScreen from '../screens/AccountScreen/IadelerimScreen';
import SorularimScreen from '../screens/AccountScreen/SorularimScreen';
import FaturaAdreslerimScreen from '../screens/AccountScreen/FaturaAdreslerimScreen';
import TeslimatAdreslerimScreen from '../screens/AccountScreen/TeslimatAdreslerimScreen';
import YorumlarimScreen from '../screens/AccountScreen/YorumlarimScreen';
import KuponlarimScreen from '../screens/AccountScreen/KuponlarimScreen';
import HarcaKazanScreen from '../screens/AccountScreen/HarcaKazanScreen';
import BildirimlerScreen from '../screens/AccountScreen/BildirimlerScreen';


const HomeStack = createNativeStackNavigator();

const HomeStackScreen = () => {
  return (
    <HomeStack.Navigator screenOptions={{headerShown: false}}>
      <HomeStack.Screen name="Ana Sayfa" component={Home} />
      <HomeStack.Screen name="Login" component={LoginScreen} />
      <HomeStack.Screen name="Account" component={AccountScreen} />
      <HomeStack.Screen name="AccountSetting" component={AccountSetting} />
      <HomeStack.Screen name="SiparislerimScreen" component={SiparislerimScreen} />
      <HomeStack.Screen name="IadelerimScreen" component={IadelerimScreen} />
      <HomeStack.Screen name="SorularimScreen" component={SorularimScreen} />
      <HomeStack.Screen name="FaturaAdreslerimScreen" component={FaturaAdreslerimScreen} />
      <HomeStack.Screen name="TeslimatAdreslerimScreen" component={TeslimatAdreslerimScreen} />
      <HomeStack.Screen name="YorumlarimScreen" component={YorumlarimScreen} />
      <HomeStack.Screen name="KuponlarimScreen" component={KuponlarimScreen} />
      <HomeStack.Screen name="HarcaKazanScreen" component={HarcaKazanScreen} />
      <HomeStack.Screen name="BildirimlerScreen" component={BildirimlerScreen} />
      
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
