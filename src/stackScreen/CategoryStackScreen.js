import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Category from '../screens/CategoryScreen/Category';
import CategoryDetail from '../screens/CategoryScreen/CategoryDetail';
import ProductDetail from '../screens/CategoryScreen/ProductDetail';
import ProductReview from '../screens/ProductDetailScreen/ProductReview';
import Approve from '../screens/ProductDetailScreen/Approve';
import Evaluate from '../screens/ProductDetailScreen/Evaluate';
import EvaluateApprove from '../screens/ProductDetailScreen/EvaluateApprove';
import ProductContent from '../screens/ProductDetailScreen/ProductContent';
import Basket from '../screens/BasketScreen/Basket';
import Seller from '../screens/ProductDetailScreen/Seller';
import Brand from '../screens/ProductDetailScreen/Brand';
import Search from '../screens/SearchScreen/Search';

const CategoryStack = createNativeStackNavigator();

const CategoryStackScreen = () => {
  return (
    <CategoryStack.Navigator screenOptions={{headerShown: false}}>
      <CategoryStack.Screen name="Kategoriler" component={Category} />
      <CategoryStack.Screen name="Kategori Detayı" component={CategoryDetail} />
      <CategoryStack.Screen name="Urun Detayı" component={ProductDetail} />
      <CategoryStack.Screen name="Satıcıya Sor" component={ProductReview} />
      <CategoryStack.Screen name="onayla" component={Approve} />
      <CategoryStack.Screen name="Degerlendir" component={Evaluate} />
      <CategoryStack.Screen name="Yorum Onay" component={EvaluateApprove} />
      <CategoryStack.Screen name="Urun Icerigi" component={ProductContent} />
      <CategoryStack.Screen name="Sepetim" component={Basket} />
      <CategoryStack.Screen name="Satıcı" component={Seller} />
      <CategoryStack.Screen name="Marka" component={Brand} />
      <CategoryStack.Screen name="Ara" component={Search} />

    </CategoryStack.Navigator>
  );
};

export default CategoryStackScreen;
