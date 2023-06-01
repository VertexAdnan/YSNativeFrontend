import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useNavigation } from "@react-navigation/native";

const LeftSideContent = ({
  amount,
  seller,
  dateStart,
  dateEnd,
  category,
  remanining,
}) => {
  // const dateStart = "01.01.2023";
  // const dateEnd = "01.01.2024";
  const date1 = new Date(dateStart);
  const date2 = new Date(dateEnd);

  function getDifferenceInDays(dateEnd) {
    const currentDate = new Date();
    const endDate = new Date(dateEnd);

    const timeDiff = Math.abs(endDate.getTime() - currentDate.getTime());
    const diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));

    return diffDays;
  }

  return (
    <View style={styles.leftSideContent}>
      <Text style={styles.categoryText}>{category}</Text>
      <Text style={styles.amountText}>
        {amount} TL Üzeri Harcamalarınızda Geçerli
      </Text>
      <Text style={styles.dateText}>
        Geçerlilik Tarihi : {dateStart?.split(" ")[0]} -{" "}
        {dateEnd?.split(" ")[0]}
      </Text>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 5,
          marginTop: 10,
        }}
      >
        <Image
          source={require("../../assets/icons/musteripaneli/and_day.png")}
          resizeMode="stretch"
          style={{
            width: 80,
            height: 30,
          }}
        />
        <Text
          style={{
            position: "absolute",
            bottom:8,
            left:32,
            color:"#333333",
            fontWeight:"600",
            fontSize:10
          }}
        >
          {parseInt(remanining, 10)}
        </Text>
      </View>
      {/* {getDifferenceInDays(dateEnd) < 7 && (
        <View style={styles.lastDayContainer}>
          <LastDay style={styles.lastDayIcon} />
          <Text style={styles.lastDayText}>{getDifferenceInDays(dateEnd)}</Text>
        </View>
      )} */}
      <Text style={styles.sellerText}>
        <Text style={styles.sellerName}>{seller}</Text> satıcısının bazı
        kategorilerinde geçerlidir.
      </Text>
    </View>
  );
};

const RightSideContent = ({ value, navigation, id, company, kuponcode }) => (
  <LinearGradient
    colors={["#FDA13D", "#FFB400"]}
    // style={styles.gradient}
    style={styles.rightSideContent}
    start={{ x: 0, y: 0.5 }}
    end={{ x: 1, y: 0.5 }}
  >
    {/* <View style={styles.rightSideContent}> */}
    <View style={styles.rightSideInnerContent}>
      <Text style={styles.valueText}>{value} TL</Text>
      <TouchableOpacity
        onPress={() => {
          navigation.navigate("Home", {
            screen: "Satıcı",
            params: {
              id: id,
              seller: company,
            },
          });
        }}
      >
        <Text style={styles.productsText}>Satıcının Ürünleri</Text>
      </TouchableOpacity>

      <Text style={styles.idText}>{kuponcode}</Text>
    </View>
    {/* </View> */}
  </LinearGradient>
);

const RoundedRects = () => (
  <>
    <View style={styles.topRoundedRect}></View>
    <View style={styles.bottomRoundedRect}></View>
  </>
);

const Coupon = ({
  amount,
  seller,
  dateStart,
  dateEnd,
  category,
  value,
  id,
  kuponcode,
  remanining,
}) => {
  const navigation = useNavigation();
  const [kupondetay, setKupondetay] = useState([]);

  const getKupondetay = async (id) => {
    try {
      console.log("takip ettiklerim");
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/coupon/getScope/${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }

      const result = await response.json();
      // console.log(result);
      if (result) {
        setKupondetay(result);
      }
    } catch (error) {
      console.log("takipci listesi  " + error);
    }
  };

  useEffect(() => {
    if (id) {
      getKupondetay(id);
    }
  }, [id]);
  // const value = 1000;
  return (
    <View style={styles.couponContainer}>
      <View style={styles.leftSideContainer}>
        <View style={styles.leftSideContentContainer}>
          <LeftSideContent
            amount={amount}
            seller={seller}
            dateStart={dateStart}
            dateEnd={dateEnd}
            category={category}
            remanining={remanining}
          />
          <RoundedRects />
        </View>
      </View>
      <RightSideContent
        kuponcode={kuponcode}
        navigation={navigation}
        value={value}
        id={id}
        company={seller}
      />
      {/* <View style={styles.bigCircle}></View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  couponContainer: {
    flex: 1,
    width: "100%",
    minHeight: 140,
    flexDirection: "row",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,

    elevation: 6,
    backgroundColor: "#fff",
    borderRadius: 10,
  },
  leftSideContainer: {
    flex: 2,
    backgroundColor: "#fff",
    borderRightWidth: 1,
    borderRightColor: "#ff6000",

    borderRadius: 10,
    padding: 8,
  },
  leftSideContentContainer: {
    flex: 1,
  },
  leftSideContent: {
    flex: 1,
  },
  categoryText: {
    fontWeight: "bold",
    fontSize: 14,
    padding: 1,
  },
  amountText: {
    fontWeight: "bold",
    fontSize: 14,
    marginTop: 2,
    letterSpacing: -0.5,
  },
  dateText: {
    fontSize: 12,
    color: "rgba(0, 0, 0, 0.5)",
    marginTop: 1,
  },
  lastDayContainer: {
    width: 32,
    height: 4,
    marginTop: 1,
  },
  lastDayIcon: {
    position: "absolute",
    top: "50%",
    width: 16,
  },
  lastDayText: {
    position: "absolute",
    top: 7,
    left: 27,
    fontWeight: "bold",
    fontSize: 12,
    color: "rgba(0, 0, 0, 0.8)",
  },
  sellerText: {
    fontSize: 12,
    fontWeight: "200",
    // position: "absolute",
    bottom: 2,
    color: "#333333",
  },
  sellerName: {
    fontWeight: "bold",
    color: "#ff6000",
    fontSize: 12,
  },
  rightSideContent: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    borderLeftWidth: 1,
    borderLeftColor: "black",
    borderRadius: 10,
    paddingRight: 1,
  },
  rightSideInnerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  valueText: {
    fontWeight: "bold",
    color: "white",
  },
  productsText: {
    fontSize: 12,
    padding: 5,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "white",
    marginTop: 2,
    color: "#fff",
    marginTop: 10,
    fontWeight: "600",
  },
  idText: {
    fontWeight: "bold",
    marginTop: 10,
    color: "#fff",
  },
  topRoundedRect: {
    position: "absolute",
    width: 2,
    height: 5,
    backgroundColor: "white",
    right: -1,
    top: 0,
    transform: [
      { translateX: 50 },
      { translateY: -50 },
      // { borderRadius: 99 },
    ],
    borderRadius: 1000,
  },
  bottomRoundedRect: {
    position: "absolute",
    width: 2,
    height: 5,
    backgroundColor: "white",
    right: -1,
    bottom: 0,
    transform: [
      { translateX: 50 },
      { translateY: 50 },
      // { borderRadius:50 },
    ],
    borderRadius: 1000,
  },
  bigCircle: {
    position: "absolute",
    width: "16.66667%",
    height: "50%",
    backgroundColor: "#dcdcdc",
    right: "-26%",
    top: "60%",
    transform: [{ translateX: -50 }, { translateY: -50 }],
    borderRadius: 1000,
  },
});

export default Coupon;
