import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Category from '../screens/CategoryScreen/Category';

const CategoryStack = createNativeStackNavigator();

const CategoryStackScreen = () => {
  return (
    <CategoryStack.Navigator screenOptions={{headerShown: false}}>
      <CategoryStack.Screen name="Kategoriler" component={Category} />
    </CategoryStack.Navigator>
  );
};

export default CategoryStackScreen;
