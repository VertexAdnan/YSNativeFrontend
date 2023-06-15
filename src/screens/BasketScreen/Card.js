import React, { useState, useEffect, useCallback } from "react";
import { View, StyleSheet, Text, Image, TouchableOpacity } from "react-native";

const ProductCard = ({ first, item, index, setShowMessage, userInfo }) => {
  const [toplam, setToplam] = useState(item?.quantity);
  // const [toplamgoster, setToplamgoster] = useState(false);

  const increment = useCallback(
    (id) => {
      setToplam(toplam + 1);
      // console.log(id)
      addBasket(id);
    },
    [toplam]
  );

  const decrement = useCallback(
    (id) => {
      if (toplam >= 2) {
        setToplam(toplam - 1);
        addBasket(id);
      } else if (toplam === 1) {
        deleteProduct(id);
      }
    },
    [toplam]
  );

  const addBasket = async (id) => {
    console.log(id);
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/cart/addToCart/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
          body: JSON.stringify({
            customer_id: userInfo ? userInfo?.customer_id : "",
            sku_id: item.sku,
            quantity: toplam,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      const result = await response.json();
      console.log(result);
      if (result.error === false) {
        setShowMessage(true);
      } else {
        setShowMessage(false);
      }
    } catch (error) {
      console.log("addBasket  " + error);
    }
  };
  const deleteProduct = async (id) => {
    console.log(id);
    try {
      const response = await fetch(
        `https://webv1.yapisepeti.com.tr/cart/removeCart`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product_id: id,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      const result = await response.json();
      console.log(result);
      if (result.error === false) {
        setShowMessage(true);
      } else {
        setShowMessage(false);
      }
    } catch (error) {
      console.log("addBasket  " + error);
    }
  };
  return (
    <>
      <View style={styles.cardbody}>
        <Image
          // source={require("../../assets/image/home/superfiyat1.jpeg")}
          source={{ uri: item.image }}
          resizeMode="stretch"
          style={styles.productimage}
        />
        <View style={{ width: "100%" }}>
          <Text numberOfLines={2} style={styles.productname}>
            {item.name}
          </Text>
          <View style={styles.ozellik}>
            <View>
              <Text
                style={{
                  fontSize: 12,
                  marginBottom: 10,
                  color: "#333333",
                }}
              >
                <Text style={{ fontWeight: "bold" }}>Özellik :</Text>{" "}
                {item.weight}
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "bold",
                  color: "#333333",
                }}
              >
                <Text
                  style={{
                    color: "grey",
                    fontSize: 12,
                    textDecorationLine: "line-through",
                  }}
                >
                  {item.price}
                </Text>{" "}
                {item.special} TL
              </Text>
            </View>
            {!first?.toFreeShipping && index === 0 ? (
              <Image
                source={require("../../assets/icons/sepet/freeCargo2.png")}
                resizeMode="stretch"
                style={styles.hizlikargoicon}
              />
            ) : (
              <Text style={styles.kargoinfo}></Text>
            )}
          </View>
        </View>
      </View>
      <View style={styles.cardfooter}>
        {first.toFreeShipping && first?.items?.length === index + 1 ? (
          <Text numberOfLines={2} style={styles.kargoinfo}>
            <Text style={{ color: "#1e90ff", color: "#333333" }}>
              Kargo bedava{" "}
            </Text>{" "}
            olması için sepetinize{" "}
            <Text style={{ fontWeight: "bold", color: "#333333" }}>
              {first.toFreeShipping} TL{" "}
            </Text>{" "}
            daha ürün ekleyin.
          </Text>
        ) : (
          <Text style={styles.kargoinfo}></Text>
        )}
        <View style={styles.indecbutton}>
          <TouchableOpacity onPress={() => decrement(item.product_id)}>
            <Image
              source={require("../../assets/icons/leftsmall.png")}
              resizeMode="stretch"
              style={styles.decrement}
            />
          </TouchableOpacity>

          <View style={styles.cizgi} />
          <Text style={{ color: "#333333", fontSize: 16 }}>{toplam}</Text>
          <View style={styles.cizgi} />
          <TouchableOpacity onPress={() => increment(item.product_id)}>
            <Image
              source={require("../../assets/icons/rightsmall.png")}
              resizeMode="stretch"
              style={styles.increment}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => deleteProduct(item.product_id)}>
          <Image
            source={require("../../assets/icons/delete.png")}
            resizeMode="stretch"
            style={styles.deleteicon}
          />
        </TouchableOpacity>
      </View>
    </>
  );
};

const Card = ({ basketproducts, setShowMessage, userInfo }) => {
  const [count, setCount] = useState(1);
  const [productDetail, setPrdouctDetail] = useState([]);

  useEffect(() => {
    if (basketproducts) {
      setPrdouctDetail(Object.values(basketproducts).flat());
    }
  }, [basketproducts]);

  return (
    <View>
      {basketproducts[0] !== undefined ? (
        basketproducts.map((first, index) => (
          <View key={index} style={styles.cardContainer}>
            <View style={styles.cardHeader}>
              <Text style={styles.headerlefttext}>
                Satıcı :{" "}
                <Text style={{ color: "#ff3d4e", fontWeight: "500" }}>
                  {first.seller_info}
                </Text>
              </Text>
              {/* <Text style={styles.headerrightext}>
                En Geç <Text style={{ fontWeight: "bold" }}>6 Şubat 2023</Text>{" "}
                Tarihinde Kargoda
              </Text> */}
            </View>
            {first.items.map((item, index) => (
              <ProductCard
                key={index}
                first={first}
                item={item}
                index={index}
                setShowMessage={setShowMessage}
                userInfo={userInfo}
              />
              // <>
              //   <View style={styles.cardbody}>
              //     <Image
              //       // source={require("../../assets/image/home/superfiyat1.jpeg")}
              //       source={{ uri: item.image }}
              //       resizeMode="stretch"
              //       style={styles.productimage}
              //     />
              //     <View style={{ width: "100%" }}>
              //       <Text numberOfLines={2} style={styles.productname}>
              //         {item.name}
              //       </Text>
              //       <View style={styles.ozellik}>
              //         <View>
              //           <Text
              //             style={{
              //               fontSize: 12,
              //               marginBottom: 10,
              //               color: "#333333",
              //             }}
              //           >
              //             <Text style={{ fontWeight: "bold" }}>Özellik :</Text>{" "}
              //             {item.weight}
              //           </Text>
              //           <Text
              //             style={{
              //               fontSize: 16,
              //               fontWeight: "bold",
              //               color: "#333333",
              //             }}
              //           >
              //             <Text
              //               style={{
              //                 color: "grey",
              //                 fontSize: 12,
              //                 textDecorationLine: "line-through",
              //               }}
              //             >
              //               {item.price}
              //             </Text>{" "}
              //             {item.special} TL
              //           </Text>
              //         </View>
              //         {!first?.toFreeShipping && index === 0 ? (
              //           <Image
              //             source={require("../../assets/icons/sepet/freeCargo2.png")}
              //             resizeMode="stretch"
              //             style={styles.hizlikargoicon}
              //           />
              //         ) : (
              //           <Text style={styles.kargoinfo}></Text>
              //         )}
              //       </View>
              //     </View>
              //   </View>
              //   <View style={styles.cardfooter}>
              //     {first.toFreeShipping &&
              //     first?.items?.length === index + 1 ? (
              //       <Text numberOfLines={2} style={styles.kargoinfo}>
              //         <Text style={{ color: "#1e90ff", color: "#333333" }}>
              //           Kargo bedava{" "}
              //         </Text>{" "}
              //         olması için sepetinize{" "}
              //         <Text style={{ fontWeight: "bold", color: "#333333" }}>
              //           {first.toFreeShipping} TL{" "}
              //         </Text>{" "}
              //         daha ürün ekleyin.
              //       </Text>
              //     ) : (
              //       <Text style={styles.kargoinfo}></Text>
              //     )}
              //     <View style={styles.indecbutton}>
              //       <TouchableOpacity onPress={decrement}>
              //         <Image
              //           source={require("../../assets/icons/leftsmall.png")}
              //           resizeMode="stretch"
              //           style={styles.decrement}
              //         />
              //       </TouchableOpacity>

              //       <View style={styles.cizgi} />
              //       <Text style={{ color: "#333333", fontSize: 16 }}>
              //         {item.quantity}
              //       </Text>
              //       <View style={styles.cizgi} />
              //       <TouchableOpacity onPress={increment}>
              //         <Image
              //           source={require("../../assets/icons/rightsmall.png")}
              //           resizeMode="stretch"
              //           style={styles.increment}
              //         />
              //       </TouchableOpacity>
              //     </View>
              //     <Image
              //       source={require("../../assets/icons/delete.png")}
              //       resizeMode="stretch"
              //       style={styles.deleteicon}
              //     />
              //   </View>
              // </>
            ))}
          </View>
        ))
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
          <Text
            style={{
              color: "#ff6000",
              marginTop: 10,
              fontWeight: "600",
            }}
          >
            Sepetinizde Ürün Bulunmamaktadır.
          </Text>
        </View>
      )}

      {/* <View style={styles.cardContainer}>
        <View style={styles.cardHeader}>
          <Text numberOfLines={1} style={styles.headerlefttext}>
            Satıcı :{" "}
            <Text
              numberOfLines={1}
              style={{ color: "#ff3d4e", fontWeight: "500" }}
            >
              Mavilim Elektronik Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Modi, ex?
            </Text>
          </Text>
          <Text numberOfLines={1} style={styles.headerrightext}>
            En Geç <Text style={{ fontWeight: "bold" }}>6 Şubat 2023</Text>{" "}
            Tarihinde Kargoda
          </Text>
        </View>
        <View style={styles.cardbody}>
          <Image
            source={require("../../assets/image/home/superfiyat1.jpeg")}
            resizeMode="stretch"
            style={styles.productimage}
          />
          <View style={{ width: "100%" }}>
            <Text numberOfLines={2} style={styles.productname}>
              Hikoki WH18DD 18V/5Ah. 140Nm Kömürsüz Şarjlı Darbeli Torklu
              Vidalama
            </Text>
            <View style={styles.ozellik}>
              <View>
                <Text style={{ fontSize: 12, marginBottom: 10 }}>
                  <Text style={{ fontWeight: "bold" }}>Özellik :</Text> 24V -
                  Yeşil
                </Text>
                <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                  <Text
                    style={{
                      color: "grey",
                      fontSize: 12,
                      textDecorationLine: "line-through",
                    }}
                  >
                    2400,00
                  </Text>{" "}
                  1850,00TL
                </Text>
              </View>
              <Image
                source={require("../../assets/icons/sepet/hizlikargo.png")}
                resizeMode="stretch"
                style={styles.hizlikargoicon}
              />
            </View>
          </View>
        </View>
        <View style={styles.cardfooter}>
          <Image
            source={require("../../assets/icons/sepet/freeCargo2.png")}
            resizeMode="stretch"
            style={styles.freecagoicon}
          />
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              width: "40%",
            }}
          >
            <View style={styles.indecbutton}>
              <TouchableOpacity onPress={() => setCount(count - 1)}>
                <Image
                  source={require("../../assets/icons/leftsmall.png")}
                  resizeMode="stretch"
                  style={styles.decrement}
                />
              </TouchableOpacity>

              <View style={styles.cizgi} />
              <Text>{count}</Text>
              <View style={styles.cizgi} />
              <TouchableOpacity onPress={() => setCount(count + 1)}>
                <Image
                  source={require("../../assets/icons/rightsmall.png")}
                  resizeMode="stretch"
                  style={styles.increment}
                />
              </TouchableOpacity>
            </View>
            <Image
              source={require("../../assets/icons/delete.png")}
              resizeMode="stretch"
              style={styles.deleteicon}
            />
          </View>
        </View>
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderWidth: 1,
    borderColor: "lightgrey",
    width: "100%",
    borderRadius: 5,
    marginBottom: 10,
  },
  cardHeader: {
    borderBottomWidth: 1,
    borderColor: "lightgrey",
    flexDirection: "row",
    padding: 10,
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerlefttext: {
    fontSize: 14,
    fontWeight: "bold",
    width: "40%",
    marginRight: 5,
  },
  headerrightext: {
    fontSize: 9,
  },
  cardbody: {
    flexDirection: "row",
    padding: 10,
    alignItems: "flex-start",
    // justifyContent: 'space-between',
  },
  productimage: {
    width: 85,
    height: 85,
    borderRadius: 10,
    marginRight: 10,
  },
  productname: {
    width: "70%",
    color: "#252525",
    fontWeight: "500",
    lineHeight: 20,
  },
  ozellik: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  hizlikargoicon: {
    width: 50,
    height: 40,
    marginLeft: 40,
  },
  cardfooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
  },
  kargoinfo: {
    width: "50%",
    fontSize: 12,
  },
  indecbutton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "lightgrey",
    // padding: 8,
    borderRadius: 5,
    width: 100,
    paddingLeft: 8,
    paddingRight: 8,
    height: 35,
  },
  decrement: {
    width: 15,
    height: 15,
    tintColor: "grey",
  },
  increment: {
    width: 15,
    height: 15,
    tintColor: "grey",
  },
  deleteicon: {
    width: 25,
    height: 22,
    tintColor: "red",
  },
  cizgi: {
    width: 0,
    height: 35,
    borderWidth: 1,
    borderColor: "lightgrey",
  },
  freecagoicon: {
    width: 80,
    height: 70,
  },
});

export default Card;
