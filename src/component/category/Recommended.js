import react from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const Recommended = ({ data }) => {
  const navigation = useNavigation();

  return (
    <View>
      {data && (
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("Category", {
              screen: "Urun Detayı",
              params: {
                id: data.product_id,
              },
            })
          }
          style={styles.slide}
        >
          <Image
            source={{ uri: data.thumb }}
            resizeMode="cover"
            style={styles.sliderImage}
          />
          <Text numberOfLines={2} style={styles.productname}>
            {data.name}
          </Text>

          <View style={styles.discount}>
            <Text numberOfLines={1} style={styles.firstDiscountext}>
              {data.price} TL{" "}
            </Text>
            <Text numberOfLines={1} style={styles.secondDiscountext}>
              %{data.discountRate}{" "}
              <Image
                source={require("../../assets/icons/bottomarrow.png")}
                resizeMode="stretch"
                style={styles.bottomarrow}
              />
            </Text>
          </View>

          <Text numberOfLines={1} style={styles.price}>
            {data.special} TL
          </Text>
          <TouchableOpacity style={styles.addBasket}>
            <Text>SEPETE EKLE</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  sliderContainer: {
    width: "100%",
    marginTop: 20,
    marginLeft: 5,

    justifyContent: "center",
  },
  slide: {
    width: 150,
    height: "100%",
    alignItems: "flex-start",
    justifyContent: "space-between",
    margin: 10,
  },
  sliderImage: {
    height: 150,
    width: "100%",
    borderWidth: 1,
    borderColor: "#e6e6e6",
    borderRadius: 5,
  },
  headertext: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 15,
    marginBottom: 20,
  },
  productname: {
    width: 150,
    color: "#4d4d4d",
    fontSize: 14,
    fontWeight: "500",
  },

  discount: {
    flexDirection: "row",
    //   marginTop: 10,
    //   marginLeft: 10,
  },
  firstDiscountext: {
    color: "darkgrey",
    marginRight: 5,
    color: "darkgrey",
    textDecorationLine: "line-through",
    fontSize: 14,
  },
  bottomarrow: {
    width: 10,
    height: 10,
    tintColor: "#008000",
  },
  secondDiscountext: {
    marginTop: 2,
    fontSize: 13,
    color: "#008000",
    fontWeight: "600",
  },
  price: {
    fontSize: 14,
    color: "#4d4d4d",
    fontWeight: "700",
    //   marginLeft: 10,
    //   marginTop: 10,
  },
  addBasket: {
    alignSelf: "center",
    marginTop: 5,
    borderWidth: 1,
    padding: 5,
    width: "100%",
    alignItems: "center",
    borderColor: "#e6e6e6",
    borderRadius: 5,
    marginBottom: 20,
  },
});

export default Recommended;
