import React from 'react';
import {
  Image,
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

const Slider2 = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.sliderContainer}>
      <Text style={styles.headertext}>Keşfetmeye Başla</Text>
      <ScrollView
        pagingEnabled={false}
        horizontal
        style={{marginRight: 20}}
        showsHorizontalScrollIndicator={false}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('Home', {
              screen: 'YapiSepetiextra',
            })
          }
          style={styles.slide}>
          <Image
            source={require('../../assets/image/home/extra.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('Home', {
              screen: 'Septtegulduren',
            })
          }
          style={styles.slide}>
          <Image
            source={require('../../assets/image/home/sepetteguldurenurunler_cover.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
          <Text style={styles.slidetext}>Sepette Güldüren Ürünler</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('Home', {
              screen: 'Sezonaozel',
            })
          }
          style={styles.slide}>
          <Image
            source={require('../../assets/image/home/sezonaozeldis.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
          <Text style={styles.slidetext}>Sezona Özel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.slide}
          onPress={() =>
            navigation.navigate('Home', {
              screen: 'Haftanınfavorileri',
            })
          }>
          <Image
            source={require('../../assets/image/home/yenigelenler.webp')}
            resizeMode="stretch"
            style={styles.sliderImage}
          />
          <Text style={styles.slidetext}>Haftanın Favori Ürünleri</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  sliderContainer: {
    width: '100%',
    marginTop: 20,
    marginLeft: 5,
    height: 250,
    justifyContent: 'center',
    marginBottom: 20,
  },
  slide: {
    width: 170,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.32,
    shadowRadius: 3.46,
    elevation: 9,
    margin: 10,
    position: 'relative',
  },
  sliderImage: {
    height: 200,
    width: '100%',
    borderRadius: 8,
    margin: 10,
  },
  headertext: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  slidetext: {
    position: 'absolute',
    top: 25,
    textAlign: 'center',
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Slider2;
