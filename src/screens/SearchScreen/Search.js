import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  Linking,
  TouchableOpacity,
  ScrollView,
} from "react-native";

const Search = ({ navigation }) => {
  ////////////////////////////////////////////////////////////////search alanı için
  const [searchTerm, setSearchTerm] = useState("");
  const [searchData, setSearchData] = useState([]);

  const handleSearch = () => {
    const encodedSearchTerm = encodeURIComponent(searchTerm);
    console.log(encodedSearchTerm);
    const apiUrl = `https://search.yapisepeti.com.tr/search/search?search=${encodedSearchTerm}`;

    //   fetch(apiUrl)
    //     .then((response) => response.json())
    //     .then((data) => {
    //       setSearchData(data);
    //       console.log(searchData);
    //       setDropdownOpen(true);
    //     })
    //     .catch((error) => {
    //       console.error(error);
    //     });
    // };
    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("API request failed.");
        }
        return response.json();
      })
      .then((data) => {
        if (!data || Object.keys(data).length === 0) {
          throw new Error("Empty response received.");
        }
        setSearchData(data);
        console.log(searchData);
      })
      .catch((error) => {
        console.error(error);
      });
  };
  const delayedSearch = (text) => {
    setSearchTerm(text);
    // setFilteredResults([]);
    setTimeout(() => {
      handleSearch();
    }, 300); // 300 ms gecikme süresi
  };
  console.log(searchData[0]?.Categories);
  console.log(searchData[0]?.Sellers);
  console.log(searchData[0]?.Products);

  return (
    <View style={styles.container}>
      <View style={styles.headerbody1}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            // flex:1,
            width: 35,
            height: 35,
            borderRadius: 60,
            backgroundColor: "white",
            justifyContent: "center",
            alignItems: "center",
            shadowColor: "black",
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        >
          <Image
            source={require("../../assets/icons/left.png")}
            resizeMode="cover"
            style={{
              width: 20,
              height: 20,
              borderRadius: 20,
              tintColor: "black",
            }}
          />
        </TouchableOpacity>
        <View style={styles.boxtwo}>
          <Image
            source={require("../../assets/icons/home/search.png")}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
            }}
          />
          <TextInput
            style={styles.input}
            placeholder="Ürün, Kategori veya Mağazalarda Ara"
            autoCapitalize="characters"
            placeholderTextColor={"grey"}
            numberOfLines={1}
            value={searchTerm}
            onChangeText={delayedSearch}
            // onChangeText={(text) => {
            //   setSearchTerm(text);
            //   setDropdownOpen(true);
            //   setFilteredResults([]);
            //   handleSearch();
            // }}
            //    onSubmitEditing={handleSearch}
          />
        </View>
      </View>
      <View style={{ backgroundColor: "#f5f5f5", flex: 1, padding: 10 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View>
            {searchData &&
              searchData[0]?.Products?.map((product, index) => (
                <View
                  key={index}
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    padding: 6,
                  }}
                >
                  <Text
                    key={product?.product_id}
                    style={styles.text}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {product?.product_name.replace(/<\/?[^>]+(>|$)/g, "")}
                  </Text>
                  <Text
                    style={styles.text1}
                    onPress={() => {
                      Linking.openURL(product?.product_url);
                    }}
                  >
                    Ürün
                  </Text>
                </View>
              ))}
          </View>
          <View>
            {searchData &&
              searchData[0]?.Categories?.map((category, index) => (
                <View
                  key={index}
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    padding: 6,
                  }}
                >
                  <Text
                    key={category?.category_id}
                    style={styles.text}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {category?.category_name.replace(/<\/?[^>]+(>|$)/g, "")}
                  </Text>
                  <Text
                    style={styles.text1}
                    onPress={() => {
                      Linking.openURL(category.category_url);
                    }}
                  >
                    Kategori
                  </Text>
                </View>
              ))}
          </View>
          <View>
            {searchData &&
              searchData[0]?.Sellers?.map((seller) => (
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    padding: 6,
                  }}
                >
                  <Text
                    key={seller?.customer_id}
                    style={styles.text}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {seller?.company_name.replace(/<\/?[^>]+(>|$)/g, "")}
                  </Text>
                  <Text
                    style={styles.text1}
                    onPress={() => {
                      Linking.openURL(seller?.url);
                    }}
                  >
                    Mağaza
                  </Text>
                </View>
              ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    flex: 3,
    fontSize: 16,
    fontWeight: "500",
  },
  text1: {
    textAlign: "center",
    flex: 1,
    fontSize: 15,
    fontWeight: "500",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  gradient: {
    width: "100%",
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
  },

  header: {
    width: "100%",
    height: 80,
  },
  headerbody1: {
    width: "100%",
    flexDirection: "row",
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    padding: 5,
    borderBottomWidth: 1,
    borderBottomColor: "lightgrey",
  },
  boxtwo: {
    flex: 7,
    backgroundColor: "#fff",
    // padding: 5,
    margin: 10,
    borderRadius: 10,
    flexDirection: "row",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    alignItems: "center",
    marginTop: 10,
    height:40
  },
  input: {
    width: "100%",
    fontSize: 14,
    height: "100%",
    padding:0
  },
});

export default Search;
