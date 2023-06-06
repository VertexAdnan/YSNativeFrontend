import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import Footyer from "../../component/home/Footyer";
import { useNavigation } from "@react-navigation/native";

const YapiSepetiextra = () => {
  const [extraInfo, setExtrainfo] = useState();
  const [isLoading, setIsloading] = useState(false);
  const navigation = useNavigation();

  const extraApi = async () => {
    try {
      setIsloading(true);
      const response = await fetch(
        "https://webv2.yapisepeti.com.tr/template/extraPage",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      const result = await response.json();
      // console.log(result);
      if (result) {
        setExtrainfo(result);
        setIsloading(false);
      } else {
        setExtrainfo([]);
        setIsloading(false);
      }
    } catch (error) {
      console.log("extraApi " + error);
      setIsloading(false);
    }
  };

  useEffect(() => {
    extraApi();
  }, []);

  // onPress={() =>
  //   navigation.navigate("Home", {
  //     screen: "Kategoriler",
  //     params: {
  //       id: item.category_id,
  //       name: item.name,
  //     },
  //   })
  // }
  // console.log(extraInfo)

  return (
    <SafeAreaView style={styles.container}>
      {!isLoading ? (
        extraInfo ? (
          <ScrollView style={{ flex: 1 }}>
            <View style={styles.header}>
              <Image
                source={require("../../assets/image/home/extra/top.png")}
                resizeMode="stretch"
                style={styles.topImage}
              />
              <Image
                source={{ uri: extraInfo?.page?.banner }}
                resizeMode="stretch"
                style={styles.altImage}
              />
            </View>
            <View style={styles.body}>
              {extraInfo?.banners?.map((item, index) => (
                <Image
                  key={index}
                  source={{ uri: item.image }}
                  resizeMode="stretch"
                  style={styles.bodyImage}
                />
              ))}
            </View>
            <View style={styles.cizgi} />
            <Footyer />
          </ScrollView>
        ) : (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              height: 500,
            }}
          >
            <Image
              style={{ width: 50, height: 50 }}
              source={require("../../assets/icons/no_data.png")}
              resizeMode="stretch"
            />
          </View>
        )
      ) : (
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            backgroundColor: "#fff",
          }}
        >
          <Image
            source={require("../../assets/animated/loading.gif")}
            style={{ width: 150, height: 150 }}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    width: "100%",
    height: 220,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,

    elevation: 8,
  },
  topImage: {
    width: "100%",
    height: "25%",
  },
  altImage: {
    width: "100%",
    height: "70%",
  },
  body: {
    padding: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  bodyImage: {
    width: "47%",
    height: 200,
    margin: 5,
    borderRadius: 20,
  },
  cizgi: {
    borderBottomWidth: 2,
    marginTop: 40,
    marginBottom: 30,
    borderColor: "darkgrey",
  },
});

export default YapiSepetiextra;
