import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Category from '../screens/CategoryScreen/Category';
import CategoryDetail from '../screens/CategoryScreen/CategoryDetail';
import ProductDetail from '../screens/CategoryScreen/ProductDetail';

const CategoryStack = createNativeStackNavigator();

const CategoryStackScreen = () => {
  return (
    <CategoryStack.Navigator screenOptions={{headerShown: false}}>
      <CategoryStack.Screen name="Kategoriler" component={Category} />
      <CategoryStack.Screen name="Kategori Detayı" component={CategoryDetail} />
      <CategoryStack.Screen name="Urun Detayı" component={ProductDetail} />
    </CategoryStack.Navigator>
  );
};

export default CategoryStackScreen;
