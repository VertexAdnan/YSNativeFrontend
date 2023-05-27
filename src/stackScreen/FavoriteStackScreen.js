import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Favorite from '../screens/FavoriteScreen/Favorite';



const FavoriteStack = createNativeStackNavigator();

const FavoriteStackScreen = () => {
  return (
    <FavoriteStack.Navigator screenOptions={{headerShown: false}}>
      <FavoriteStack.Screen name="Favorilerim" component={Favorite} />
    </FavoriteStack.Navigator>
  );
};

export default FavoriteStackScreen;
