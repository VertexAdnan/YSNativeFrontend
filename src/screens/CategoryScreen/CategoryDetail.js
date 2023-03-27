import React, {useRef, useState} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Footyer from '../../component/home/Footyer';

const categories = [
  'Kategori 1',
  'Kategori 2',
  'Kategori 3',
  'Kategori 4',
  'Kategori 5',
];

const CategoryDetail = ({navigation}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const scrollViewRef = useRef(null);

  const handlePrevButton = () => {
    if (selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
      scrollViewRef.current?.scrollTo({
        x: selectedIndex * 120 - 120,
        y: 0,
        animated: true,
      });
    }
  };

  const handleNextButton = () => {
    if (selectedIndex < categories.length - 1) {
      setSelectedIndex(selectedIndex + 1);
      scrollViewRef.current?.scrollTo({
        x: selectedIndex * 120 + 120,
        y: 0,
        animated: true,
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerbody1}>
          <View style={styles.boxtwo}>
            <Image
              source={require('../../assets/icons/home/search.png')}
              resizeMode="contain"
              style={{
                width: 30,
                height: 30,
              }}
            />
            <TextInput
              style={styles.input}
              placeholder="Seçilen Kategori ismi gelecek"
              autoCapitalize="characters"
              placeholderTextColor={'grey'}
              numberOfLines={1}
            />
          </View>
          <TouchableOpacity>
            <Image
              source={require('../../assets/icons/home/account.png')}
              resizeMode="contain"
              style={{
                width: 30,
                height: 30,
              }}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.headerbody2}>
          <View style={styles.icongroup}>
            <Image
              source={require('../../assets/icons/filtre.png')}
              resizeMode="contain"
              style={{
                width: 25,
                height: 25,
                marginRight: 5,
              }}
            />
            <Text style={styles.icontext}>Filtrele</Text>
          </View>
          <View style={styles.icongroup}>
            <Image
              source={require('../../assets/icons/siralama.png')}
              resizeMode="contain"
              style={{
                width: 25,
                height: 25,
                marginRight: 5,
              }}
            />
            <Text style={styles.icontext}>Sıralama</Text>
          </View>
        </View>
      </View>
      <ScrollView style={styles.body}>
        <View style={styles.ickategori}>
          <TouchableOpacity onPress={handlePrevButton}>
            <Image
              source={require('../../assets/icons/back.png')}
              resizeMode="contain"
              style={{
                width: 25,
                height: 25,
                marginRight: 5,
              }}
            />
          </TouchableOpacity>
          <ScrollView
            pagingEnabled={false}
            horizontal
            ref={scrollViewRef}
            showsHorizontalScrollIndicator={false}>
            {categories.map((category, index) => (
              <View key={index} style={styles.ickategoricard}>
                <Text>{category}</Text>
              </View>
            ))}
          </ScrollView>
          <TouchableOpacity onPress={handleNextButton}>
            <Image
              source={require('../../assets/icons/next.png')}
              resizeMode="contain"
              style={{
                width: 25,
                height: 25,
                marginLeft: 5,
              }}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.productBody}>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Category', {
                screen: 'Urun Detayı',
                params: {
                  id: 1,
                },
              })
            }
            style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat2.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text style={styles.productname}>Ürün İsmi</Text>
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

            <Text style={styles.price}>425.40 TL</Text>
            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 30,
                  height: 30,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Category', {
                screen: 'Urun Detayı',
                params: {
                  id: 1,
                },
              })
            }
            style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat4.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text style={styles.productname}>Ürün İsmi</Text>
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

            <Text style={styles.price}>425.40 TL</Text>
            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 100,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Category', {
                screen: 'Urun Detayı',
                params: {
                  id: 1,
                },
              })
            }
            style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat1.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text style={styles.productname}>Ürün İsmi</Text>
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

            <Text style={styles.price}>425.40 TL</Text>
            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 100,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Category', {
                screen: 'Urun Detayı',
                params: {
                  id: 1,
                },
              })
            }
            style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat2.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text style={styles.productname}>Ürün İsmi</Text>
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

            <Text style={styles.price}>425.40 TL</Text>
            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 100,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Category', {
                screen: 'Urun Detayı',
                params: {
                  id: 1,
                },
              })
            }
            style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat2.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text style={styles.productname}>Ürün İsmi</Text>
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

            <Text style={styles.price}>425.40 TL</Text>
            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 100,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Category', {
                screen: 'Urun Detayı',
                params: {
                  id: 1,
                },
              })
            }
            style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat2.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <Text style={styles.productname}>Ürün İsmi</Text>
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

            <Text style={styles.price}>425.40 TL</Text>
            <TouchableOpacity style={styles.addBasket}>
              <Text>SEPETE EKLE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoritebuton}>
              <Image
                source={require('../../assets/icons/favorite.png')}
                resizeMode="contain"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 100,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <Footyer />
        </View>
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
    height: 120,
  },
  headerbody1: {
    width: '100%',
    flexDirection: 'row',
    height: '60%',
    borderBottomWidth: 1,
    borderColor: 'lightgrey',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  boxtwo: {
    backgroundColor: '#fff',
    padding: 5,
    margin: 10,
    borderRadius: 10,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#95a99b',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    alignItems: 'center',
    marginTop: 10,
  },
  input: {
    width: '80%',
    fontSize: 16,
    height: '100%',
  },
  headerbody2: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: '40%',
    borderBottomWidth: 1,
    borderColor: 'lightgrey',
  },
  icongroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icontext: {
    color: '#5b5b5b',
    fontSize: 16,
    fontWeight: '600',
  },
  body: {
    flex: 1,
  },
  ickategori: {
    marginTop: 20,
    width: '100%',
    height: 70,
    backgroundColor: '#fff',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
  },
  box: {
    borderColor: 'lightgrey',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  ickategoricard: {
    width: 150,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'lightgrey',
    borderRadius: 10,
    marginRight: 10,
  },
  productBody: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    marginBottom: 100,
  },
  productcard: {
    width: '44%',
    height: 320,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    margin: 10,
    position: 'relative',
  },
  productImage: {
    height: 150,
    width: '90%',
    margin: 10,
    marginBottom: 10,
  },
  price: {
    fontSize: 16,
    color: '#252525',
    fontWeight: '600',
    marginLeft: 10,
    marginTop: 20,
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
    top: 0,
    right: 0,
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
});

export default CategoryDetail;
