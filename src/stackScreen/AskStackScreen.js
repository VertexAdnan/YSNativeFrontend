import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ask from '../screens/AskScreen/Ask';
import { TouchableWithoutFeedback, Image } from 'react-native';


const AskStack = createNativeStackNavigator();

const AskStackScreen = ({ navigation }) => {
  return (
    <AskStack.Navigator screenOptions={{
      // headerStyle: { backgroundColor: '#c55' },
      headerTitleStyle: {
        color: 'black',
        fontSize: 20,
      },
      headerTitleAlign: 'center',
      title: 'Yapı Sepeti Yardım Merkezi',
      headerLeft: () => (
        <TouchableWithoutFeedback onPress={() => navigation.navigate('Home')}>
           <Image
            source={require('../assets/icons/home/back.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              borderRadius:50,
            }}
          />
        </TouchableWithoutFeedback>
      ),
    }}>
      <AskStack.Screen name="Bidiya Sor" component={Ask} />
    </AskStack.Navigator>
  );
};

export default AskStackScreen;
