import * as React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "../screens/HomeScreen/Home";
import LoginScreen from "../screens/Login/LoginScreen";
import YapiSepetiextra from "../screens/HomeScreen/YapiSepetiextra";
import Sezonaozel from "../screens/HomeScreen/Sezonaozel";
import Septtegulduren from "../screens/HomeScreen/Septtegulduren";
import Haftanınfavorileri from "../screens/HomeScreen/Haftanınfavorileri";
import AccountScreen from "../screens/Login/AccountScreen";
import AccountSetting from "../screens/AccountScreen/AccountSetting";
import SiparislerimScreen from "../screens/AccountScreen/SiparislerimScreen";
import IadelerimScreen from "../screens/AccountScreen/IadelerimScreen";
import SorularimScreen from "../screens/AccountScreen/SorularimScreen";
import FaturaAdreslerimScreen from "../screens/AccountScreen/FaturaAdreslerimScreen";
import TeslimatAdreslerimScreen from "../screens/AccountScreen/TeslimatAdreslerimScreen";
import YorumlarimScreen from "../screens/AccountScreen/YorumlarimScreen";
import KuponlarimScreen from "../screens/AccountScreen/KuponlarimScreen";
import HarcaKazanScreen from "../screens/AccountScreen/HarcaKazanScreen";
import BildirimlerScreen from "../screens/AccountScreen/BildirimlerScreen";
import ProductDetail from "../screens/CategoryScreen/ProductDetail";
import Category from "../screens/CategoryScreen/Category";
import CategoryDetail from "../screens/CategoryScreen/CategoryDetail";
import ProductReview from "../screens/ProductDetailScreen/ProductReview";
import Approve from "../screens/ProductDetailScreen/Approve";
import Evaluate from "../screens/ProductDetailScreen/Evaluate";
import EvaluateApprove from "../screens/ProductDetailScreen/EvaluateApprove";
import ProductContent from "../screens/ProductDetailScreen/ProductContent";
import Basket from "../screens/BasketScreen/Basket";
import Seller from "../screens/ProductDetailScreen/Seller";
import Takipettigimsatici from "../screens/AccountScreen/Takipettigimsatici";
import Yapisepetiakademi from "../screens/AccountScreen/Yapisepetiakademi";
import Search from "../screens/SearchScreen/Search";

const HomeStack = createNativeStackNavigator();

const HomeStackScreen = () => {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Ana Sayfa" component={Home} />
      <HomeStack.Screen name="Login" component={LoginScreen} />
      <HomeStack.Screen name="Account" component={AccountScreen} />
      <HomeStack.Screen name="AccountSetting" component={AccountSetting} />
      <HomeStack.Screen
        name="SiparislerimScreen"
        component={SiparislerimScreen}
      />
      <HomeStack.Screen name="IadelerimScreen" component={IadelerimScreen} />
      <HomeStack.Screen name="SorularimScreen" component={SorularimScreen} />
      <HomeStack.Screen
        name="FaturaAdreslerimScreen"
        component={FaturaAdreslerimScreen}
      />
      <HomeStack.Screen
        name="TeslimatAdreslerimScreen"
        component={TeslimatAdreslerimScreen}
      />
      <HomeStack.Screen name="YorumlarimScreen" component={YorumlarimScreen} />
      <HomeStack.Screen name="KuponlarimScreen" component={KuponlarimScreen} />
      <HomeStack.Screen name="HarcaKazanScreen" component={HarcaKazanScreen} />
      <HomeStack.Screen
        name="BildirimlerScreen"
        component={BildirimlerScreen}
      />
      <HomeStack.Screen name="Ara" component={Search} />
      <HomeStack.Screen name="YapiSepetiextra" component={YapiSepetiextra} />
      <HomeStack.Screen name="Sezonaozel" component={Sezonaozel} />
      <HomeStack.Screen name="Septtegulduren" component={Septtegulduren} />
      <HomeStack.Screen
        name="Haftanınfavorileri"
        component={Haftanınfavorileri}
      />
      <HomeStack.Screen name="Kategoriler" component={Category} />
      <HomeStack.Screen name="Kategori Detayı" component={CategoryDetail} />
      <HomeStack.Screen name="Urun Detayı" component={ProductDetail} />
      <HomeStack.Screen name="Satıcıya Sor" component={ProductReview} />
      <HomeStack.Screen name="onayla" component={Approve} />
      <HomeStack.Screen name="Degerlendir" component={Evaluate} />
      <HomeStack.Screen name="Yorum Onay" component={EvaluateApprove} />
      <HomeStack.Screen name="Urun Icerigi" component={ProductContent} />
      <HomeStack.Screen name="Sepetim" component={Basket} />
      <HomeStack.Screen name="Satıcı" component={Seller} />
      <HomeStack.Screen
        name="Takipettigimsatici"
        component={Takipettigimsatici}
      />
      <HomeStack.Screen
        name="Yapisepetiakademi"
        component={Yapisepetiakademi}
      />
    </HomeStack.Navigator>
  );
};

export default HomeStackScreen;
