import React, { useState, useEffect, useContext } from "react";

import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Modal,
  Pressable,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Coupon from "../AccountScreen/Coupon";
import Couponkullanici from "../AccountScreen/Couponkullanici";
import Couponyapisepeti from "../AccountScreen/Couponyapisepeti";
import { AuthContext } from "../../context/AuthContext";

const KuponlarimScreen = ({ navigation }) => {
  const [filterkupon, setFilterkupon] = useState(0);
  const [allcoupons, setAllCopuns] = useState([]);
  const [filtercoupons, setFiltercoupons] = useState([]);
  const [kuponname, setKuponName] = useState("");
  const [saticikupon, setSaticiKupon] = useState([]);
  const [yapikupon, setYapiKupon] = useState([]);
  const [allcategorys, setAllcategorys] = useState([]);
  const [categoryfilter, setCategoryfilter] = useState("");
  const { userInfo } = useContext(AuthContext);
  // const customer_id = 3356;
  const customer_id = userInfo?.customer_id;

  const getcoupon = async () => {
    try {
      const response = await fetch(
        `http://193.31.116.20/coupon/customer/${customer_id}`,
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
      if (result) {
        setAllCopuns(result);
      } else {
        setAllCopuns([]);
      }
    } catch (error) {
      console.log("getcoupon " + error);
    }
  };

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

      if (result) {
        setAllcategorys(result);
      }
    } catch (error) {
      console.log("CATEGORY  " + error);
    }
  };

  useEffect(() => {
    getcoupon();
    getAllcategories();
  }, []);

  useEffect(() => {
    if (allcoupons.coupons || allcoupons.userCoupons) {
      filtermethod(0, categoryfilter);
    }
  }, [allcoupons]);

  const filtermethod = (id, category_id) => {
    console.log(id);
    setFilterkupon(id);
    setCategoryfilter(category_id);
    if (category_id !== "") {
      const categoryname = allcategorys?.find(
        (item) => item.category_id === category_id
      );
      setKuponName(categoryname.name);
      // setFiltercoupons(
      //   allcoupons?.coupons?.category_ids?.filter((kupon) => kupon.seller_id === "1")
      // );
      const filteredArray = allcoupons?.coupons?.filter((item) => {
        const categoryIds = JSON.parse(item.category_ids); // category_ids alanını bir diziye dönüştürün
        return Array.isArray(categoryIds) && categoryIds.includes(category_id); // 1069 kategorisini içeren öğeleri filtreleyin
      });
      setFiltercoupons(filteredArray);
    } else {
      switch (id) {
        case 1:
          setFiltercoupons(
            allcoupons.coupons.filter((kupon) => kupon.status === "1")
          );
          setKuponName("Satıcı Kuponları");
          break;
        case 3:
          setFiltercoupons(
            allcoupons?.coupons.filter((kupon) => kupon.seller_id === 0)
          );
          setKuponName("Yapı Sepeti Kuponları");
          break;
        case 2:
          setFiltercoupons(allcoupons.userCoupons);
          setKuponName("Harca Kazan Kuponlarım");
          break;
        case 0:
          setFiltercoupons(allcoupons);
          setKuponName("");
          setSaticiKupon(
            allcoupons.coupons.filter((kupon) => kupon.seller_id === "1")
          );
          setYapiKupon(
            allcoupons.coupons.filter((kupon) => kupon.seller_id === "0")
          );
          break;

        default:
          setFiltercoupons([]);
          break;
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#fda13d", "#ff3d4e"]}
        style={styles.gradient}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.iconcontainer}
        >
          <Image
            source={require("../../assets/icons/newleft.png")}
            style={styles.newlefticon}
          />
        </TouchableOpacity>
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
          Kuponlarım
        </Text>
        <Text></Text>
      </LinearGradient>
      {allcoupons &&
        allcoupons?.coupons &&
        allcoupons?.userCoupons &&
        allcoupons?.coupons[0] !== undefined &&
        allcoupons?.userCoupons[0] !== undefined && (
          <View style={styles.butongroup}>
            <View style={styles.hizlifiltrecontainer}>
              <Text style={styles.btntext}>Hızlı Filitre</Text>
            </View>
            <ScrollView
              pagingEnabled={false}
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              <TouchableOpacity
                onPress={() => filtermethod(0, categoryfilter)}
                style={styles.hızlıfiltre}
              >
                <Text
                  style={{
                    color: filterkupon === 0 ? "#ff6000" : "#333333",
                    fontWeight: "500",
                  }}
                >
                  Tümü
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => filtermethod(2, categoryfilter)}
                style={styles.hızlıfiltre}
              >
                <Text
                  style={{
                    color: filterkupon === 2 ? "#ff6000" : "#333333",
                    fontWeight: "500",
                  }}
                >
                  Harca Kazan
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => filtermethod(3, categoryfilter)}
                style={styles.hızlıfiltre}
              >
                <Text
                  style={{
                    color: filterkupon === 3 ? "#ff6000" : "#333333",
                    fontWeight: "500",
                  }}
                >
                  Yapı Sepeti
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.hızlıfiltre}
                onPress={() => filtermethod(4, categoryfilter)}
              >
                <Text
                  style={{
                    color: filterkupon === 4 ? "#ff6000" : "#333333",
                    fontWeight: "500",
                  }}
                >
                  Mağaza Kuponları
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.hızlıfiltre}
                onPress={() => filtermethod(1, categoryfilter)}
              >
                <Text
                  style={{
                    color: filterkupon === 1 ? "#ff6000" : "#333333",
                    fontWeight: "500",
                  }}
                >
                  Kullandıklarım
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        )}
      {allcoupons &&
        allcoupons?.coupons &&
        allcoupons?.userCoupons &&
        allcoupons?.coupons[0] !== undefined &&
        allcoupons?.userCoupons[0] !== undefined && (
          <View style={styles.butongroup}>
            <View style={styles.hizlifiltrecontainer}>
              <Text style={styles.btntext}>Kategoriler</Text>
            </View>
            <ScrollView
              pagingEnabled={false}
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {allcategorys &&
                allcategorys.map((item, index) => (
                  <TouchableOpacity
                    onPress={() => filtermethod(filterkupon, item.category_id)}
                    key={index}
                    style={styles.hızlıfiltre}
                  >
                    <Text
                      style={{
                        color:
                          categoryfilter === item.category_id
                            ? "#ff6000"
                            : "#333333",
                        fontWeight: "500",
                      }}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                ))}
            </ScrollView>
          </View>
        )}
      <ScrollView style={styles.body}>
        {allcoupons ? (
          allcoupons?.coupons && allcoupons?.userCoupons ? (
            allcoupons?.coupons[0] !== undefined &&
            allcoupons?.userCoupons[0] !== undefined ? (
              <View style={styles.cardcontainer}>
                {filtercoupons && filterkupon === 1 && (
                  <>
                    <Text style={styles.kupontextheader}>{kuponname}</Text>
                    {filtercoupons?.map((item, index) => (
                      <View key={index} style={styles.cardtwo}>
                        <Coupon
                          kuponcode={item.coupon_code}
                          amount={item.cart_total}
                          seller={"Satıcı Kuponu"}
                          dateStart={item.date_start}
                          dateEnd={item.date_end}
                          category={item.categories}
                          value={item.value}
                          id={item.coupon_id}
                          remanining={item.remanining}
                        />
                      </View>
                    ))}
                  </>
                )}
                {filtercoupons && filterkupon === 4 && (
                  <>
                    <Text style={styles.kupontextheader}>{kuponname}</Text>
                    {filtercoupons?.map((item, index) => (
                      <View key={index} style={styles.cardtwo}>
                        <Coupon
                          kuponcode={item.coupon_code}
                          amount={item.cart_total}
                          seller={"Satıcı Kuponu"}
                          dateStart={item.date_start}
                          dateEnd={item.date_end}
                          category={item.categories}
                          value={item.value}
                          id={item.coupon_id}
                          remanining={item.remanining}
                        />
                      </View>
                    ))}
                  </>
                )}
                {filtercoupons && filterkupon === 3 && (
                  <>
                    <Text style={styles.kupontextheader}>{kuponname}</Text>
                    {filtercoupons?.map((item, index) => (
                      <View key={index} style={styles.cardtwo}>
                        <Couponyapisepeti
                          kuponcode={item.coupon_code}
                          amount={item.cart_total}
                          seller="Yapı Sepeti"
                          dateStart={item.date_start}
                          dateEnd={item.date_end}
                          category={item.categories}
                          value={item.value}
                          id={item.coupon_id}
                          remanining={item.remanining}
                        />
                      </View>
                    ))}
                  </>
                )}
                {filtercoupons && filterkupon === 2 && (
                  <>
                    <Text style={styles.kupontextheader}>{kuponname}</Text>
                    {filtercoupons?.map((item, index) => (
                      <View key={index} style={styles.cardtwo}>
                        <Couponkullanici
                          key={index}
                          date_added={item.date_added}
                          is_used={item.is_used}
                          value={item.value}
                          ucoupon_id={item.ucoupon_id}
                        />
                      </View>
                    ))}
                  </>
                )}
                {filtercoupons && filterkupon === 0 && (
                  <>
                    {filtercoupons?.userCoupons && (
                      <Text style={styles.kupontextheader}>
                        Harca Kazan Kuponlarım
                      </Text>
                    )}
                    {filtercoupons?.userCoupons?.map((item, index) => (
                      <View key={index} style={styles.cardtwo}>
                        <Couponkullanici
                          date_added={item.date_added}
                          is_used={item.is_used}
                          value={item.value}
                          ucoupon_id={item.ucoupon_id}
                        />
                      </View>
                    ))}
                    {yapikupon[0] !== undefined && (
                      <Text style={styles.kupontextheader}>
                        Yapı Sepeti Kuponları
                      </Text>
                    )}
                    {yapikupon?.map((item, index) => (
                      <View key={index} style={styles.cardtwo}>
                        <Couponyapisepeti
                          kuponcode={item.coupon_code}
                          amount={item.cart_total}
                          seller={kampansellerid?.company}
                          dateStart={item.date_start}
                          dateEnd={item.date_end}
                          category={item.categories}
                          value={item.value}
                          id={item.coupon_id}
                          remanining={item.remanining}
                        />
                      </View>
                    ))}
                    {saticikupon[0] !== undefined && (
                      <Text style={styles.kupontextheader}>
                        Satıcı Kuponları
                      </Text>
                    )}
                    {saticikupon?.map((item, index) => (
                      <View key={index} style={styles.cardtwo}>
                        <Coupon
                          kuponcode={item.coupon_code}
                          amount={item.cart_total}
                          seller={kampansellerid?.company}
                          dateStart={item.date_start}
                          dateEnd={item.date_end}
                          category={item.categories}
                          value={item.value}
                          id={item.coupon_id}
                          remanining={item.remanining}
                        />
                      </View>
                    ))}
                  </>
                )}
              </View>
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
            }}
          >
            <Image
              source={require("../../assets/animated/loading.gif")}
              style={{ width: 120, height: 120 }}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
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
    padding: 10,
  },
  butongroup: {
    margin: 10,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    borderRadius: 10,
    elevation: 8,
  },
  btntext: {
    fontWeight: "bold",
    width: "30%",
  },
  hızlıfiltre: {
    marginRight: 10,
  },
  body: {
    flex: 1,
    marginBottom: 20,
  },
  kupontextheader: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#252525",
    marginTop: 10,
  },
  cardcontainer: {
    padding: 15,
  },
  card: {
    width: "100%",
    height: 150,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,

    elevation: 10,
    backgroundColor: "#fff",

    borderRadius: 10,
    flexDirection: "row",
    marginBottom: 10,
  },
  cizgi: {
    width: "100%",
    borderWidth: 1,
    borderColor: "lightgrey",
  },
  cardleft: {
    width: "60%",
    height: "100%",
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  cardRight: {
    width: "40%",
    // backgroundColor: '#ff6000',
    height: "100%",
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    position: "relative",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  daire: {
    position: "absolute",
    top: "25%",
    right: -55,
    width: 80,
    height: 80,
    borderRadius: 120,
    backgroundColor: "#fff",
  },
  textone: {
    fontSize: 16,
    color: "#424242",
    fontWeight: "bold",
    marginBottom: 5,
  },
  textwo: {
    color: "grey",
    fontSize: 14,
  },
  alttext: {
    fontSize: 12,
  },
  iconcontainer: {
    borderWidth: 2,
    borderColor: "#fff",
    borderRadius: 35,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    width: 30,
    height: 30,
    alignSelf: "center",
  },
  newlefticon: {
    tintColor: "#fff",
    width: 20,
    height: 20,
  },
  hizlifiltrecontainer: {
    width: "30%",
    padding: 5,
    borderRightColor: "#4D4D4D",
    borderRightWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  btntext: {
    fontWeight: "bold",
    color: "#333333",
    fontSize: 14,
  },
  cardtwo: {
    width: "95%",
    // backgroundColor: "#fff",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,

    elevation: 6,
    margin: 10,
  },
});

export default KuponlarimScreen;
