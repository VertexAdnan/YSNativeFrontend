import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import LinearGradient from "react-native-linear-gradient";

const LeftSideContent = () => {
  const dateStart = "01.01.2023";
  const dateEnd = "01.01.2024";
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
      <Text style={styles.categoryText}>Ev Yaşam</Text>
      <Text style={styles.amountText}>
        100 TL Üzeri Harcamalarınızda Geçerli
      </Text>
      <Text style={styles.dateText}>Geçerlilik Tarihi : 01.01.2023</Text>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Text>Son</Text>
        <Image
          source={require("../../assets/icons/account/soniki.png")}
          resizeMode="stretch"
          style={{
            width: 20,
            height: 20,
            margin: 5,
          }}
        />
        <Text>gün</Text>
      </View>
      {/* {getDifferenceInDays(dateEnd) < 7 && (
        <View style={styles.lastDayContainer}>
          <LastDay style={styles.lastDayIcon} />
          <Text style={styles.lastDayText}>{getDifferenceInDays(dateEnd)}</Text>
        </View>
      )} */}
      <Text style={styles.sellerText}>
        <Text style={styles.sellerName}>Yapısepeti</Text> satıcısının bazı
        kategorilerinde geçerlidir.
      </Text>
    </View>
  );
};

const RightSideContent = ({ value }) => (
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
      <Text style={styles.productsText}>Satıcının Ürünleri</Text>
      <Text style={styles.idText}>HK-202300150</Text>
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

const Coupon = () => {
  const value = 1000;
  return (
    <View style={styles.couponContainer}>
      <View style={styles.leftSideContainer}>
        <View style={styles.leftSideContentContainer}>
          <LeftSideContent
          // amount={amount}
          // seller={seller}
          // dateStart={dateStart}
          // dateEnd={dateEnd}
          // category={category}
          />
          <RoundedRects />
        </View>
      </View>
      <RightSideContent value={value} />
      {/* <View style={styles.bigCircle}></View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  couponContainer: {
    flex: 1,
    width: "100%",
    height: 140,
    flexDirection: "row",
    overflow: "hidden",
  },
  leftSideContainer: {
    flex: 2,
    backgroundColor: "white",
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
    position: "absolute",
    bottom: 2,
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
