import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Basket from '../screens/BasketScreen/Basket';
import LinearGradient from 'react-native-linear-gradient';
import { Text, StyleSheet } from 'react-native';

const BasketStack = createNativeStackNavigator();

function LogoTitle() {
  return (
    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
      colors={['#fda13d', '#ff3d4e']} style={styles.linearGradient} >
      <Text style={styles.buttonText}>
        Sepetim (2 Ürün)
      </Text>
    </LinearGradient>
  );
}

const BasketStackScreen = () => {
  return (
    <BasketStack.Navigator screenOptions={{
      // headerStyle: { backgroundColor: '#ff3d4e' },
      // headerTitleStyle: {
      //   color: 'white',
      //   fontSize: 18,
      //   fontWeight: 'bold',
      // },
      // headerTitleAlign: 'center',
      // title: (props) => <LogoTitle {...props} />
    }}>
      <BasketStack.Screen name="Sepetim" component={Basket} options={{ headerTitle: (props) => <LogoTitle {...props} /> }} />
    </BasketStack.Navigator>
  );
};

export default BasketStackScreen;
const styles = StyleSheet.create({
  linearGradient: {
    flex: 1,
    margin: 15,
    // paddingLeft: 15,
    // marginRight: 15,
    // borderRadius: 5
  },
  buttonText: {    
    fontSize: 18,
    fontWeight: 'bold',
    
    color: '#ffffff',
    backgroundColor: 'transparent',
  },
});