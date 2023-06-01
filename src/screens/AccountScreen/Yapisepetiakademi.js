import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Button,
  Alert,
  Dimensions,
  PixelRatio,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import YoutubePlayer from "react-native-youtube-iframe";



const Card = ({ item }) => {
  const [alttag, setAltag] = useState(false);

  return (
    <View style={styles.card}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 10,
        }}
      >
        <Text
          style={{
            color: "#333333",
            fontSize: 16,
            fontWeight: "400",
          }}
        >
          {item?.name}
        </Text>
        <View
          style={{
            borderWidth: 1,
            borderColor: "#333333",
            borderRadius: 20,
            padding: 5,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TouchableOpacity onPress={() => setAltag(!alttag)}>
            <Image
              source={require("../../assets/icons/updown.png")}
              resizeMode="stretch"
              style={{
                width: 20,
                height: 20,
                tintColor: "#333333",
              }}
            />
          </TouchableOpacity>
        </View>
      </View>
      {alttag && (
        <View
          style={{
            borderTopWidth: 1,
            borderColor: "lightgrey",
            padding: 10,
          }}
        >
          <Text
            style={{
              color: "#333333",
              fontSize: 14,
              fontWeight: "500",
              textAlign: "justify",
            }}
          >
           {item?.content}
          </Text>
        </View>
      )}
    </View>
  );
};

const YouTubePlayer = ({data}) => {
  const [playing, setPlaying] = useState(false);

  const onStateChange = useCallback((state) => {
    if (state === "ended") {
      setPlaying(false);
      Alert.alert("video has finished playing!");
    }
  }, []);

  const togglePlaying = useCallback(() => {
    setPlaying((prev) => !prev);
  }, []);

  // https://webv2.yapisepeti.com.tr/template/academy/getContent
  // Gruplanmış halde akademi içeriği

  // https://webv2.yapisepeti.com.tr/template/academy/getGroups
  // Sadece başlıklar

  return (
    <View style={styles.videocontainercard}>
      <YoutubePlayer
        height={200}
        play={playing}
        videoId={data?.content.split("v=")[1]}
        onChangeState={onStateChange}
      />
      <Text
        style={{
          color: "#333333",
          fontWeight: "500",
          textAlign: "center",
          marginTop: 10,
        }}
      >
       {data?.name}
      </Text>
    </View>
  );
};
const Yapisepetiakademi = ({ navigation }) => {
  const [filter, setFilter] = useState(0);
  const [sorulars, setSorular] = useState([]);
  const [yonetmeliks, setYonetmelik] = useState([]);
  const [egitim, setEgitim] = useState([]);



  const getAkademi = async () => {
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/template/academy/getContent`,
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
      // console.log(result)
      if (result) {
        setSorular(result["Sık sorulan sorular?"]);
        setYonetmelik(result["Yönetmelikler"]);
        setEgitim(result["Eğitim"]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getBasliklar = async () => {
    try {
      const response = await fetch(
        `https://webv2.yapisepeti.com.tr/template/academy/getGroups `,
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
      // console.log(result)
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAkademi();
    getBasliklar();
  }, []);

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
          Yapı Sepeti Akademi
        </Text>
        <Text></Text>
      </LinearGradient>
      <View style={styles.butongroup}>
        {/* <ScrollView
          pagingEnabled={false}
          horizontal
          showsHorizontalScrollIndicator={false}
        
        > */}
        <TouchableOpacity
          onPress={() => setFilter(0)}
          style={filter === 0 ? styles.cizgiview : styles.cizgisizview}
        >
          <Text style={filter === 0 ? styles.cizgitext : styles.cizgisiztext}>
            Sık Sorulan Sorular?
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setFilter(1)}
          style={filter === 1 ? styles.cizgiview : styles.cizgisizview}
        >
          <Text style={filter === 1 ? styles.cizgitext : styles.cizgisiztext}>
            Yönetmelikler
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setFilter(2)}
          style={filter === 2 ? styles.cizgiview : styles.cizgisizview}
        >
          <Text style={filter === 2 ? styles.cizgitext : styles.cizgisiztext}>
            Eğitim
          </Text>
        </TouchableOpacity>
        {/* </ScrollView> */}
      </View>
      <ScrollView
        style={{
          flex: 1,
          marginBottom: 10,
        }}
      >
        {filter === 0 && (
          <View style={{ marginBottom: 50 }}>
            {sorulars.map((item, index) => (
              <Card key={index} item={item} />
            ))}
          </View>
        )}
        {filter === 1 && (
          <View style={{ marginBottom: 50 }}>
            {yonetmeliks.map((item, index) => (
              <Card key={index} item={item} />
            ))}
          </View>
        )}
        {filter === 2 && (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-start",
              flexWrap: "wrap",
              marginBottom: 20,
              flex: 1,
              width: "100%",
            }}
          >
            {egitim.map((item, index) => (
              <YouTubePlayer key={index} data={item} />
            ))}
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
  butongroup: {
    margin: 10,
    flexDirection: "row",
    // alignItems: "center",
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
    paddingLeft: 10,
    paddingRight: 10,
    marginTop: 15,
  },
  cizgiview: {
    height: 50,
    padding: 10,
    borderTopWidth: 2,
    borderColor: "#ff3d4e",
    // width: 140,
    alignItems: "center",
    justifyContent: "center",
  },
  cizgisizview: {
    // width: 140,
    height: 50,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cizgitext: {
    color: "#333333",
    fontSize: 12,
    fontWeight: "bold",
    // textAlign: "center",
  },
  cizgisiztext: {
    color: "#333333",
    fontSize: 12,
    fontWeight: "500",
    // textAlign: "center",
  },
  card: {
    margin: 10,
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
  videocontainercard: {
    margin: 10,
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
    width: "95%",
    minHeight: 140,
    padding: 10,
  },
});

export default Yapisepetiakademi;
