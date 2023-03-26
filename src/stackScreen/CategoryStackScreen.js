import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Category from '../screens/CategoryScreen/Category';
import CategoryDetail from '../screens/CategoryScreen/CategoryDetail';

const CategoryStack = createNativeStackNavigator();

const CategoryStackScreen = () => {
  return (
    <CategoryStack.Navigator screenOptions={{headerShown: false}}>
      <CategoryStack.Screen name="Kategoriler" component={Category} />
      <CategoryStack.Screen name="Kategori Detayı" component={CategoryDetail} />
    </CategoryStack.Navigator>
  );
};

export default CategoryStackScreen;
