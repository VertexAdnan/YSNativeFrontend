import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Footyer from '../../component/home/Footyer';

const HaftanNfavorileri = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={{flex: 1}}>
        <View style={styles.header}>
          <Image
            source={require('../../assets/image/home/extra/top.png')}
            resizeMode="stretch"
            style={styles.topImage}
          />
        </View>
        <View style={styles.category}>
          <TouchableOpacity style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat1.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text numberOfLines={2} style={styles.productname}>
              Ürün Adı
            </Text>
            <View style={styles.star}>
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Text>(0)</Text>
            </View>

            <View style={styles.discount}>
              <Text style={styles.firstDiscountext}>169,00</Text>
              <Text style={styles.secondDiscountext}>%12</Text>
            </View>
            <Text style={[styles.price, {color: '#252525'}]}>1490,00₺</Text>

            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.sharebuton}>
              <Image
                source={require('../../assets/icons/share.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <TouchableOpacity style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat2.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text numberOfLines={2} style={styles.productname}>
              Ürün Adı
            </Text>
            <View style={styles.star}>
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Text>(0)</Text>
            </View>

            <View style={styles.discount}>
              <Text style={styles.firstDiscountext}>169,00</Text>
              <Text style={styles.secondDiscountext}>%12</Text>
            </View>
            <Text style={[styles.price, {color: '#252525'}]}>1490,00₺</Text>

            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.sharebuton}>
              <Image
                source={require('../../assets/icons/share.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <TouchableOpacity style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat5.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text numberOfLines={2} style={styles.productname}>
              Ürün Adı
            </Text>
            <View style={styles.star}>
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Text>(0)</Text>
            </View>

            <View style={styles.discount}>
              <Text style={styles.firstDiscountext}>169,00</Text>
              <Text style={styles.secondDiscountext}>%12</Text>
            </View>
            <Text style={[styles.price, {color: '#252525'}]}>1490,00₺</Text>

            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.sharebuton}>
              <Image
                source={require('../../assets/icons/share.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <TouchableOpacity style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat4.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text numberOfLines={2} style={styles.productname}>
              Ürün Adı
            </Text>
            <View style={styles.star}>
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Text>(0)</Text>
            </View>

            <View style={styles.discount}>
              <Text style={styles.firstDiscountext}>169,00</Text>
              <Text style={styles.secondDiscountext}>%12</Text>
            </View>
            <Text style={[styles.price, {color: '#252525'}]}>1490,00₺</Text>

            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.sharebuton}>
              <Image
                source={require('../../assets/icons/share.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <TouchableOpacity style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat1.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text numberOfLines={2} style={styles.productname}>
              Ürün Adı
            </Text>
            <View style={styles.star}>
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Text>(0)</Text>
            </View>

            <View style={styles.discount}>
              <Text style={styles.firstDiscountext}>169,00</Text>
              <Text style={styles.secondDiscountext}>%12</Text>
            </View>
            <Text style={[styles.price, {color: '#252525'}]}>1490,00₺</Text>

            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.sharebuton}>
              <Image
                source={require('../../assets/icons/share.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <TouchableOpacity style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat2.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text numberOfLines={2} style={styles.productname}>
              Ürün Adı
            </Text>
            <View style={styles.star}>
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon}
              />
              <Text>(0)</Text>
            </View>

            <View style={styles.discount}>
              <Text style={styles.firstDiscountext}>169,00</Text>
              <Text style={styles.secondDiscountext}>%12</Text>
            </View>
            <Text style={[styles.price, {color: '#252525'}]}>1490,00₺</Text>

            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.sharebuton}>
              <Image
                source={require('../../assets/icons/share.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
        <View style={styles.cizgi} />
        <Footyer />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    width: '100%',
    height: 50,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,

    elevation: 8,
  },
  topImage: {
    width: '100%',
    height: '100%',
  },

  body: {
    padding: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  bodyImage: {
    width: '47%',
    height: 130,
    margin: 5,
    borderRadius: 20,
  },
  category: {
    padding: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  productcard: {
    width: '44%',
    height: 350,
    alignItems: 'flex-start',
    justifyContent: 'space-around',
    margin: 10,
    position: 'relative',
    // marginBottom: 20,
  },
  productImage: {
    height: 180,
    width: '90%',
    margin: 10,
  },
  price: {
    fontSize: 16,
    color: '#252525',
    fontWeight: '600',
    marginLeft: 10,
    marginTop: 10,
  },
  addBasket: {
    alignSelf: 'center',
    marginTop: 10,
    borderWidth: 1,
    padding: 5,
    width: '100%',
    alignItems: 'center',
    borderRadius: 5,
  },
  productname: {
    marginBottom: 20,
    marginLeft: 10,
  },
  star: {
    flexDirection: 'row',
    marginLeft: 10,
  },
  starIcon: {
    tintColor: 'darkgrey',
    width: 15,
    height: 15,
    marginRight: 5,
  },
  favoritebuton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#fff',
    padding: 5,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  sharebuton: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#fff',
    padding: 5,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  discount: {
    flexDirection: 'row',
    marginTop: 10,
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  firstDiscountext: {
    color: 'darkgrey',
    marginRight: 10,
    color: 'darkgrey',
    textDecorationLine: 'line-through',
    fontSize: 16,
  },
  secondDiscountext: {
    fontSize: 16,
    color: '#008000',
    fontWeight: '600',
  },
  cizgi: {
    borderBottomWidth: 2,
    marginTop: 40,
    marginBottom: 30,
    borderColor: 'darkgrey',
  },
});

export default HaftanNfavorileri;
