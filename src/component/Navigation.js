/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-native/no-inline-styles */
import * as React from "react";
import { useContext, useState } from "react";

import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
  StatusBar,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeStackScreen from "../stackScreen/HomeStackScreen";
import CategoryStackScreen from "../stackScreen/CategoryStackScreen";
import BasketStackScreen from "../stackScreen/BasketStackScreen";
import FavoriteStackScreen from "../stackScreen/FavoriteStackScreen";
import AskStackScreen from "../stackScreen/AskStackScreen";

const Tab = createBottomTabNavigator();

const Navigation = () => {
  return (
    <NavigationContainer
      fallback={<ActivityIndicator color="blue" size="large" />}
    >
      <Tab.Navigator
        useLegacyImplementation
        initialRouteName="Home"
        screenOptions={{
          tabBarHideOnKeyboard: true,
          tabBarShowLabel: false,
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#ffffff",
            height: 60,
            borderTopWidth: 3,
            borderTopColor: "#ff3d4e",
            padding: 0,
            margin: 0,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeStackScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.icons}>
                <Image
                  source={require("../assets/icons/musteripaneli/ys_icon.png")}
                  resizeMode="contain"
                  style={{
                    width: 40,
                    height: 40,
                  }}
                />
                <Text
                  style={{
                    color: focused ? "#ff6000" : "#000",
                    fontSize: 10,
                    fontWeight: "500",
                  }}
                >
                  Ana Sayfa
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="Category"
          component={CategoryStackScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.icons}>
                <Image
                  source={require("../assets/icons/musteripaneli/kategoriler.png")}
                  resizeMode="contain"
                  style={{
                    width: 38,
                    height: 38,
                    tintColor: focused ? "#ff6000" : "#000",
                  }}
                />
                <Text
                  style={{
                    color: focused ? "#ff6000" : "#000",
                    fontSize: 10,

                    fontWeight: "500",
                  }}
                >
                  Kategoriler
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="Basket"
          component={BasketStackScreen}
          options={{
            tabBarStyle: { display: "none" },
            tabBarIcon: ({ focused }) => (
              <>
                <View style={styles.icons}>
                  <Image
                    source={require("../assets/icons/musteripaneli/sepetim.png")}
                    resizeMode="contain"
                    style={{
                      width: 40,
                      height: 40,

                      tintColor: focused ? "#ff6000" : "#000",
                    }}
                  />
                  <Text
                    style={{
                      color: focused ? "#ff6000" : "#000",
                      fontSize: 10,
                      fontWeight: "500",
                    }}
                  >
                    Sepetim
                  </Text>
                </View>
              </>
            ),
          }}
        />
        <Tab.Screen
          name="Favorite"
          component={FavoriteStackScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.icons}>
                <Image
                  source={require("../assets/icons/musteripaneli/favorilerim.png")}
                  resizeMode="contain"
                  style={{
                    width: 40,
                    height: 40,
                    tintColor: focused ? "#ff6000" : "#000",
                  }}
                />
                <Text
                  style={{
                    color: focused ? "#ff6000" : "#000",
                    fontSize: 10,
                    fontWeight: "500",
                  }}
                >
                  Favorilerim
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="Ask"
          component={AskStackScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.icons}>
                <Image
                  source={require("../assets/icons/musteripaneli/bidi.png")}
                  resizeMode="contain"
                  style={{
                    width: 40,
                    height: 40,
                  }}
                />
                <Text
                  style={{
                    color: focused ? "#ff6000" : "#000",
                    fontSize: 10,
                    fontWeight: "500",
                  }}
                >
                  Bıdı'ya Sor?
                </Text>
              </View>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  icons: {
    alignItems: "center",
    justifyContent: "flex-start",
    height: "100%",
  },
  sepet: {
    alignItems: "center",
    justifyContent: "center",
    top: -10,
    borderRadius: 50,
    width: 75,
    height: 75,
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    shadowColor: "#7F5DF0",
    borderRadius: 50,
  },
});

export default Navigation;
