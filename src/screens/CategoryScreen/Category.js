import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useIsFocused } from "@react-navigation/native";

const Category = ({ navigation, route }) => {
  const [number, setNumber] = useState();
  const [categoryList, setCategorylist] = useState([]);
  const [category, setCategory] = useState();
  const [anacategory, setAnacategoryname] = useState("");
  const { id, name } = route.params || {};
  const isFocused = useIsFocused();
  const [allcategorys, setAllcategorys] = useState([]);

  const getAllcategories = async () => {
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/getCategoriesMain`,
        {
          method: "GET",
          headers: {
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
        setAllcategorys(result);
      }
    } catch (error) {
      console.log("CATEGORY  " + error);
    }
  };

  const getCategoryList = async () => {
    try {
      const response = await fetch(
        "https://enigma.yapisepeti.com.tr/api/Mainmenu",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result) {
        setCategorylist(result.categories);
      }
    } catch (error) {
      console.log("CATEGORY  " + error);
    }
  };

  useEffect(() => {
    if (isFocused) {
      getAllcategories();
      getCategoryList();
    }
  }, [isFocused]);

  useEffect(() => {
    if (isFocused) {
      if ((id, name)) {
        filterCategory(id, name);
      } else {
        const firstcategory = allcategorys.find((item) => item.category_id);
        // console.log(allcategorys[0].category_id)
        if (firstcategory !== undefined) {
          filterCategory(firstcategory.category_id);
        }
      }
    }
  }, [allcategorys, id, name, isFocused]);

  const filterCategory = async (number, anacategoryname) => {
    const categorys = categoryList.find((item) => {
      return item.category_id == number;
    });
    setCategory(categorys);
    setNumber(number);
    setAnacategoryname(anacategoryname);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.boxLeft}>
        {allcategorys &&
          allcategorys?.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => filterCategory(item.category_id, item.name)}
              style={[
                styles.card,
                {
                  borderWidth: 1,
                  borderColor: number === item.category_id ? "#ff6000" : "#fff",
                },
              ]}
            >
              <Image
                source={require("../../assets/icons/home/yapi_malzemeleri.png")}
                resizeMode="contain"
                style={{
                  width: 35,
                  height: 35,
                  tintColor:
                    number === item.category_id ? "#ff6000" : "#252525",
                }}
              />
              <Text
                style={[
                  styles.categoryname,
                  {
                    color: number === item.category_id ? "#ff6000" : "#252525",
                  },
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
      </ScrollView>

      <View style={styles.boxRight}>
        {category ? (
          <ScrollView style={{ flex: 1 }}>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                marginBottom: 20,
              }}
            >
              {category?.parents?.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() =>
                    navigation.navigate("Category", {
                      screen: "Kategori Detayı",
                      params: {
                        id: item.category_id,
                        name: item.name,
                        href:item.href
                      },
                    })
                  }
                  style={styles.cardContainer}
                >
                  <View style={styles.card1}>
                    <Image
                      source={{ uri: item.image }}
                      resizeMode="stretch"
                      style={styles.image}
                    />
                  </View>
                  <Text style={styles.categoryname}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              style={styles.allproductbuton}
              onPress={() =>
                navigation.navigate("Category", {
                  screen: "Kategori Detayı",
                  params: {
                    id: number,
                    name: anacategory,
                
                  },
                })
              }
            >
              <Text style={styles.alttext}>Tüm Ürünleri Gör</Text>
              <Image
                source={require("../../assets/icons/right.png")}
                resizeMode="contain"
                style={{
                  width: 25,
                  height: 25,
                  tintColor: "#ff6000",
                }}
              />
            </TouchableOpacity>
          </ScrollView>
        ) : (
          <View
            style={{
              width: "100%",
              height: "100%",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              source={require("../../assets/animated/loading.gif")}
              style={{ width: 120, height: 120 }}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 4,
    backgroundColor: "#fff",
    flexDirection: "row",
  },
  boxLeft: {
    flex: 1,
    padding: 10,
    marginBottom: 0,
    backgroundColor: "#c0c0c0",
  },
  boxRight: {
    flex: 3,
    backgroundColor: "#fff",
    backgroundColor: "#e6e6e6",
  },
  card: {
    width: 90,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.32,
    shadowRadius: 3.46,
    elevation: 9,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 15,
    padding: 5,
  },
  categoryname: {
    marginTop: 10,
    textAlign: "center",
    fontSize: 10,
    color: "#252525",
    fontWeight: "bold",
  },

  cardContainer: {
    width: 70,
    height: 70,
    alignItems: "center",
    justifyContent: "flex-start",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.32,
    shadowRadius: 3.46,
    elevation: 9,
    margin: 10,
    marginBottom: 60,
  },
  card1: {
    width: "100%",
    height: "100%",
    margin: 10,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  alttext: {
    alignSelf: "center",

    fontSize: 16,
    fontWeight: "600",
    color: "#ff6000",
    // textDecorationLine: "underline",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },
  allproductbuton: {
    borderWidth: 1,
    alignSelf: "center",
    padding: 10,
    marginBottom: 20,
    marginTop: 20,
    borderColor: "#ff6000",
    backgroundColor: "#fff",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});

export default Category;
