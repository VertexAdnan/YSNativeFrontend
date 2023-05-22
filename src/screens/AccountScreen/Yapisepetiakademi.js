import React, { useState, useCallback, useRef } from "react";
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

const sorular = [
  { text: "Ürünü nasıl iade edebilirim?" },
  { text: "Nasıl kupon kullanırım?" },
  { text: "Satıcıya nasıl soru sorarım?" },
  { text: "Ürün hakkında nasıl detaylı bilgi alırım?" },
  { text: "Ürün değerlendirme ve yorum?" },
  { text: "Satıcı değerlendirme ve yorum?" },
  { text: "Harca kazan hakkında detaylı bilgi?" },
  { text: "Puanlarımı nasıl kupona çeviririm?" },
  { text: "Nasıl yeni teslimat adresi eklerim?" },
];

const yonetmelik = [
  { text: "Ürün Yönetmeliği" },
  { text: "Sipariş Yönetmeliği" },
  { text: "Kargo Yönetmeliği" },
  { text: "Bildirim Yönetmeliği" },
  { text: "Soru-Cevap Yönetmeliği" },
  { text: "Fatura Yönetmeliği" },
  { text: "İade Yönetmeliği" },
];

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
          {item.text}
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
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident
            molestiae architecto corrupti rerum, quidem laboriosam quas debitis
            voluptas aliquam error quod minima. Officia, aliquid quas itaque,
            sint autem minus architecto, sequi blanditiis cupiditate deleniti
            illo perspiciatis. Dicta nemo magnam est porro provident earum ad
            neque numquam error sequi? Numquam culpa fuga deserunt laborum
            perspiciatis. Mollitia corporis ex, pariatur reprehenderit inventore
            aspernatur error laudantium esse libero laborum qui eveniet beatae
            dolor porro quis atque? Rem dolor iste culpa aliquid in odio maxime
            sequi consequuntur! Exercitationem atque recusandae explicabo
            commodi? Quis consequatur cum possimus molestiae quae ad praesentium
            commodi est vel recusandae.
          </Text>
        </View>
      )}
    </View>
  );
};

const YouTubePlayer = () => {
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

  return (
    <View style={styles.videocontainercard}>
      <YoutubePlayer
        height={200}
        play={playing}
        videoId={"JCKn21qqVDg"}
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
        Ürün Soru-Cevap
      </Text>
    </View>
  );
};
const Yapisepetiakademi = ({ navigation }) => {
  const [filter, setFilter] = useState(0);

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
            {sorular.map((item, index) => (
              <Card key={index} item={item} />
            ))}
          </View>
        )}
        {filter === 1 && (
          <View style={{ marginBottom: 50 }}>
            {yonetmelik.map((item, index) => (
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
            <YouTubePlayer />
            <YouTubePlayer />
            <YouTubePlayer />
            <YouTubePlayer />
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
