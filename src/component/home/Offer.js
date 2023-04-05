import React from "react";
import {
  Image,
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";

const Offer = ({ title, secondScroll }) => {
  return (
    <View style={styles.sliderContainer}>
      <Text style={styles.headertext}>{title}</Text>
      <ScrollView
        pagingEnabled={false}
        horizontal
        style={{ marginRight: 20 }}
        showsHorizontalScrollIndicator={false}
      >
        <View style={styles.slide}>
          <Image
            source={require("../../assets/image/home/superfiyat1.jpeg")}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
          <Text style={styles.productname}>Ürün İsmi</Text>
          <View style={styles.star}>
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Text>(0)</Text>
          </View>
          <View style={styles.discount}>
            <Text style={styles.firstDiscountext}>649,00 TL </Text>
            <Text style={styles.secondDiscountext}>
              %34{" "}
              <Image
                source={require("../../assets/icons/bottomarrow.png")}
                resizeMode="stretch"
                style={styles.bottomarrow}
              />
            </Text>
          </View>

          <Text style={styles.price}>425.40 TL</Text>
          <TouchableOpacity style={styles.addBasket}>
            <Text>SEPETE EKLE</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.slide}>
          <Image
            source={require("../../assets/image/home/superfiyat2.jpeg")}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
          <Text style={styles.productname}>Ürün İsmi</Text>
          <View style={styles.star}>
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Text>(0)</Text>
          </View>
          <View style={styles.discount}>
            <Text style={styles.firstDiscountext}>649,00 TL </Text>
            <Text style={styles.secondDiscountext}>
              %34{" "}
              <Image
                source={require("../../assets/icons/bottomarrow.png")}
                resizeMode="stretch"
                style={styles.bottomarrow}
              />
            </Text>
          </View>

          <Text style={styles.price}>425.40 TL</Text>
          <TouchableOpacity style={styles.addBasket}>
            <Text>SEPETE EKLE</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.slide}>
          <Image
            source={require("../../assets/image/home/superfiyat5.jpeg")}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
          <Text style={styles.productname}>Ürün İsmi</Text>
          <View style={styles.star}>
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Text>(0)</Text>
          </View>
          <View style={styles.discount}>
            <Text style={styles.firstDiscountext}>649,00 TL </Text>
            <Text style={styles.secondDiscountext}>
              %34{" "}
              <Image
                source={require("../../assets/icons/bottomarrow.png")}
                resizeMode="stretch"
                style={styles.bottomarrow}
              />
            </Text>
          </View>

          <Text style={styles.price}>425.40 TL</Text>
          <TouchableOpacity style={styles.addBasket}>
            <Text>SEPETE EKLE</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.slide}>
          <Image
            source={require("../../assets/image/home/superfiyat4.jpeg")}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
          <Text style={styles.productname}>Ürün İsmi</Text>
          <View style={styles.star}>
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Image
              source={require("../../assets/icons/star.png")}
              resizeMode="stretch"
              style={styles.starIcon}
            />
            <Text>(0)</Text>
          </View>
          <View style={styles.discount}>
            <Text style={styles.firstDiscountext}>649,00 TL </Text>
            <Text style={styles.secondDiscountext}>
              %34{" "}
              <Image
                source={require("../../assets/icons/bottomarrow.png")}
                resizeMode="stretch"
                style={styles.bottomarrow}
              />
            </Text>
          </View>

          <Text style={styles.price}>425.40 TL</Text>
          <TouchableOpacity style={styles.addBasket}>
            <Text>SEPETE EKLE</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      {secondScroll && (
        <ScrollView
          pagingEnabled={false}
          horizontal
          style={{ marginRight: 20, marginTop: 20 }}
          showsHorizontalScrollIndicator={false}
        >
          <View style={styles.slide}>
            <Image
              source={require("../../assets/image/home/superfiyat1.jpeg")}
              resizeMode="stretch"
              style={styles.sliderImage}
            />
            <Text style={styles.productname}>Ürün İsmi</Text>
            <View style={styles.star}>
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Text>(0)</Text>
            </View>
            <View style={styles.discount}>
              <Text style={styles.firstDiscountext}>649,00 TL </Text>
              <Text style={styles.secondDiscountext}>
                %34{" "}
                <Image
                  source={require("../../assets/icons/bottomarrow.png")}
                  resizeMode="stretch"
                  style={styles.bottomarrow}
                />
              </Text>
            </View>

            <Text style={styles.price}>425.40 TL</Text>
            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.slide}>
            <Image
              source={require("../../assets/image/home/superfiyat2.jpeg")}
              resizeMode="stretch"
              style={styles.sliderImage}
            />
            <Text style={styles.productname}>Ürün İsmi</Text>
            <View style={styles.star}>
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Text>(0)</Text>
            </View>
            <View style={styles.discount}>
              <Text style={styles.firstDiscountext}>649,00 TL </Text>
              <Text style={styles.secondDiscountext}>
                %34{" "}
                <Image
                  source={require("../../assets/icons/bottomarrow.png")}
                  resizeMode="stretch"
                  style={styles.bottomarrow}
                />
              </Text>
            </View>

            <Text style={styles.price}>425.40 TL</Text>
            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.slide}>
            <Image
              source={require("../../assets/image/home/superfiyat5.jpeg")}
              resizeMode="stretch"
              style={styles.sliderImage}
            />
            <Text style={styles.productname}>Ürün İsmi</Text>
            <View style={styles.star}>
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Text>(0)</Text>
            </View>
            <View style={styles.discount}>
              <Text style={styles.firstDiscountext}>649,00 TL </Text>
              <Text style={styles.secondDiscountext}>
                %34{" "}
                <Image
                  source={require("../../assets/icons/bottomarrow.png")}
                  resizeMode="stretch"
                  style={styles.bottomarrow}
                />
              </Text>
            </View>

            <Text style={styles.price}>425.40 TL</Text>
            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.slide}>
            <Image
              source={require("../../assets/image/home/superfiyat4.jpeg")}
              resizeMode="stretch"
              style={styles.sliderImage}
            />
            <Text style={styles.productname}>Ürün İsmi</Text>
            <View style={styles.star}>
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require("../../assets/icons/star.png")}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Text>(0)</Text>
            </View>
            <View style={styles.discount}>
              <Text style={styles.firstDiscountext}>649,00 TL </Text>
              <Text style={styles.secondDiscountext}>
                %34{" "}
                <Image
                  source={require("../../assets/icons/bottomarrow.png")}
                  resizeMode="stretch"
                  style={styles.bottomarrow}
                />
              </Text>
            </View>

            <Text style={styles.price}>425.40 TL</Text>
            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
    justifyContent: "flex-start",
    margin: 10,
  },
  sliderImage: {
    height: 100,
    width: "100%",
    margin: 10,
    marginBottom: 40,
  },
  headertext: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 15,
    marginBottom: 20,
  },
  productname: {
    marginBottom: 20,
    marginLeft: 10,
  },
  star: {
    flexDirection: "row",
    marginLeft: 10,
  },
  starIcon: {
    tintColor: "darkgrey",
    width: 15,
    height: 15,
    marginRight: 5,
  },
  discount: {
    flexDirection: "row",
    marginTop: 10,
    marginLeft: 10,
  },
  firstDiscountext: {
  color:"darkgrey",
    marginRight: 10,
    color: 'darkgrey',
    marginRight: 10,
    color: "darkgrey",
    textDecorationLine: "line-through",
    fontSize: 16,
  },
  bottomarrow: {
    width: 10,
    height: 10,
    tintColor: "#008000",
  },
  secondDiscountext: {
    fontSize: 16,
    color: "#008000",
    fontWeight: "600",
  },
  price: {
    fontSize: 16,
    color: "#008000",
    fontWeight: "600",
    marginLeft: 10,
    marginTop: 10,
  },
  addBasket: {
    alignSelf: "center",
    marginTop: 10,
    borderWidth: 1,
    padding: 5,
    width: "100%",
    alignItems: "center",
  },
});
export default Offer;
