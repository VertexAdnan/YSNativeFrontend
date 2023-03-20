import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Ask from '../screens/AskScreen/Ask';

const AskStack = createNativeStackNavigator();

const AskStackScreen = () => {
  return (
    <AskStack.Navigator screenOptions={{headerShown: false}}>
      <AskStack.Screen name="Bidiya Sor" component={Ask} />
    </AskStack.Navigator>
  );
};

export default AskStackScreen;
