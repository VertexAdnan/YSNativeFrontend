import React, { useState } from "react";
import { Text, View, Image } from "react-native";
import Button from "@ant-design/react-native/lib/button";
import Progress from "@ant-design/react-native/lib/progress";
import WhiteSpace from "@ant-design/react-native/lib/white-space";

const ProgressCom = ({ count1, count2, count3, count4, count5 }) => {

  // const onAdd = () => {
  //   let newVal = value3 + 1;
  //   if (newVal > 1000) {
  //     newVal = 0;
  //   }
  //   setValue3(newVal);
  // };


  return (
    <View style={{ flex: 1, marginHorizontal: 5 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Image
          source={require("../../assets/icons/star.png")}
          resizeMode="stretch"
          style={{
            tintColor: "#ffb400",
            width: 14,
            height: 14,
            marginRight: 5,
          }}
        />
        <Text style={{ paddingHorizontal: 5 }}>5</Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            flex: 1,
          }}
        >
          <View style={{ marginRight: 10, height: 4, flex: 1 }}>
            <Progress
              percent={(count5 / 1000) * 100}
              barStyle={{ color: "#ffb400" }}
            />
          </View>
          <Text>({count5})</Text>
        </View>
      </View>

      {/* <Button
        style={{ width: 50, marginLeft: 10 }}
        type="ghost"
        size="small"
        onPress={onAdd}>
        (+-)1
      </Button> */}

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Image
          source={require("../../assets/icons/star.png")}
          resizeMode="stretch"
          style={{
            tintColor: "#ffb400",
            width: 14,
            height: 14,
            marginRight: 5,
          }}
        />
        <Text style={{ paddingHorizontal: 5 }}>4</Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            flex: 1,
          }}
        >
          <View style={{ marginRight: 10, height: 4, flex: 1 }}>
            <Progress
              percent={(count4 / 1000) * 100}
              barStyle={{ color: "#ffb400" }}
            />
          </View>
          <Text>({count4})</Text>
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Image
          source={require("../../assets/icons/star.png")}
          resizeMode="stretch"
          style={{
            tintColor: "#ffb400",
            width: 14,
            height: 14,
            marginRight: 5,
          }}
        />
        <Text style={{ paddingHorizontal: 5 }}>3</Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            flex: 1,
          }}
        >
          <View style={{ marginRight: 10, height: 4, flex: 1 }}>
            <Progress
              percent={(count3 / 1000) * 100}
              barStyle={{ backgroundColor: "#ffb400" }}
            />
          </View>
          <Text>({count3})</Text>
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Image
          source={require("../../assets/icons/star.png")}
          resizeMode="stretch"
          style={{
            tintColor: "#ffb400",
            width: 14,
            height: 14,
            marginRight: 5,
          }}
        />
        <Text style={{ paddingHorizontal: 5 }}>2</Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            flex: 1,
          }}
        >
          <View style={{ marginRight: 10, height: 4, flex: 1 }}>
            <Progress
              percent={(count2 / 1000) * 100}
              strokeColor="orange"
            />
          </View>
          <Text>({count2})</Text>
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Image
          source={require("../../assets/icons/star.png")}
          resizeMode="stretch"
          style={{
            tintColor: "#ffb400",
            width: 14,
            height: 14,
            marginRight: 5,
          }}
        />
        <Text style={{ paddingHorizontal: 5 }}>1</Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            flex: 1,
          }}
        >
          <View style={{ marginRight: 10, height: 4, flex: 1 }}>
            <Progress
              percent={(count1 / 1000) * 100}
              barStyle={{ color: "#ffb400" }}
            />
          </View>
          <Text>({count1})</Text>
        </View>
      </View>
    </View>
  );
};

export default ProgressCom;
