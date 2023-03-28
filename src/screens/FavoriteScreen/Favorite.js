import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';


const Favorite = ({navigation}) => {
  return (
    <SafeAreaView style={{backgroundColor:"white"}}>
      <LinearGradient
        colors={['#fda13d', '#ff3d4e']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{width: '100%',minHeight:"7%"}}>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Text style={{fontSize: 16, color: 'white'}}>Favorilerim (5)</Text>
        </View>
      </LinearGradient>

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
          placeholder="Ürün,kategori veya mağaza ara"
          autoCapitalize="characters"
          placeholderTextColor={'grey'}
          numberOfLines={1}
        />
      </View>

      <View style={styles.headerbody2}>
        <TouchableOpacity style={styles.icongroup}>
          <Image
            source={require('../../assets/icons/favorite/filter-filitre.png')}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
              marginRight: 5,
            }}
          />
          <Text style={styles.icontext}> Hızlı Filtrele</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.icongroup2}>
          <Image
            source={require('../../assets/icons/favorite/filter-sirala.png')}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
              marginRight: 5,
            }}
          />
          <Text style={styles.icontext}>Kampanyalılar</Text>
        </TouchableOpacity>
      </View>
      <ScrollView>
      {/* <View style={styles.filterMenu}>
        <View style={{width:"50%"}}>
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

        </View>
        </View>
             
      </View> */}






<View style={styles.productBody}>
          <TouchableOpacity
            // onPress={() =>
            //   navigation.navigate('Category', {
            //     screen: 'Urun Detayı',
            //     params: {
            //       id: 1,
            //     },
            //   })
            // }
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
          
        </View>
      </ScrollView>
      

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  favorite: {
    // height: '19%',
  
  },
  boxtwo: {    
    backgroundColor: '#fff',
    paddingHorizontal: 5,
    margin: 10,
    borderRadius: 10,
    flexDirection: 'row',
    // borderWidth: 1,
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
    width: '85%',
    fontSize: 16,
    height: '100%',
    
  },
  headerbody2: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius:10,
    // height: '20%',
    paddingHorizontal:10,
    paddingVertical:5,    
    // borderWidth: 1,
    borderColor: 'lightgrey',
    marginHorizontal:10,
    marginVertical:5,
    // borderColor: '#95a99b',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  icongroup: {
    paddingVertical:5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth:1,
    flex:1,
    borderRightColor:'lightgrey',
  },
  icongroup2: {
    paddingVertical:5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex:1
  },
  icontext: {
    color: '#5b5b5b',
    fontSize: 16,
    fontWeight: '600',
      
  },
  filterMenu:{
    flexDirection:"row",
    flexWrap:"wrap",
    justifyContent:"center",
    alignItems:"center",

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
  slide: {
    width: 150,
    height: '100%',
     alignItems: 'flex-start',
     justifyContent: 'flex-start',
    margin: 10,
   
    
  },
  sliderImage: {
    height: 100,
    width: '100%',
    margin: 10,
    marginBottom: 40,
  },
  headertext: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 15,
    marginBottom: 20,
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
  discount: {
    flexDirection: 'row',
    marginTop: 10,
    marginLeft: 10,
  },
  firstDiscountext: {
  color:"darkgrey",
    marginRight: 10,
    color: 'darkgrey',
    textDecorationLine: 'line-through',
    fontSize: 16,
  },
  bottomarrow: {
    width: 10,
    height: 10,
    tintColor: '#008000',
  },
  secondDiscountext: {
    fontSize: 16,
    color: '#008000',
    fontWeight: '600',
  },
  price: {
    fontSize: 16,
    color: '#008000',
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

export default Favorite;
