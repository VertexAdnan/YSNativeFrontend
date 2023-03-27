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


const Favorite = () => {
  return (
    <SafeAreaView>
      <LinearGradient
        colors={['#fda13d', '#ff3d4e']}
        style={{width: '100%', height:"5%"}}>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Text style={{fontSize: 20, color: 'white'}}>favorilerim (5)</Text>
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
        <View style={styles.icongroup}>
          <Image
            source={require('../../assets/icons/favorite/filter-filitre.png')}
            resizeMode="contain"
            style={{
              width: 25,
              height: 25,
              marginRight: 5,
            }}
          />
          <Text style={styles.icontext}> Hızlı Filtrele</Text>
        </View>
        <View style={styles.icongroup}>
          <Image
            source={require('../../assets/icons/favorite/filter-sirala.png')}
            resizeMode="contain"
            style={{
              width: 25,
              height: 25,
              marginRight: 5,
            }}
          />
          <Text style={styles.icontext}>Kampanyalılar</Text>
        </View>
      </View>
      <ScrollView>
      <View style={styles.filterMenu}>
        <View style={{width:"50%"}}>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/superfiyat1.jpeg')}
            resizeMode="stretch"
            style={styles.sliderImage}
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
          <View style={styles.discount}>
            <Text style={styles.firstDiscountext}>649,00 TL </Text>
            <Text style={styles.secondDiscountext}>
              %34{' '}
              <Image
                source={require('../../assets/icons/bottomarrow.png')}
                resizeMode="stretch"
                style={styles.bottomarrow}
              />
            </Text>
          </View>

          <Text style={styles.price}>425.40 TL</Text>
          <TouchableOpacity style={styles.addBasket}>
            <Text>SEPETE EKLE</Text>
          </TouchableOpacity>
        </View>

        </View>

        <View style={{width:"50%"}}>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/superfiyat1.jpeg')}
            resizeMode="stretch"
            style={styles.sliderImage}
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
          <View style={styles.discount}>
            <Text style={styles.firstDiscountext}>649,00 TL </Text>
            <Text style={styles.secondDiscountext}>
              %34{' '}
              <Image
                source={require('../../assets/icons/bottomarrow.png')}
                resizeMode="stretch"
                style={styles.bottomarrow}
              />
            </Text>
          </View>

          <Text style={styles.price}>425.40 TL</Text>
          <TouchableOpacity style={styles.addBasket}>
            <Text>SEPETE EKLE</Text>
          </TouchableOpacity>
        </View>

        </View>
        <View style={{width:"50%"}}>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/superfiyat1.jpeg')}
            resizeMode="stretch"
            style={styles.sliderImage}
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
          <View style={styles.discount}>
            <Text style={styles.firstDiscountext}>649,00 TL </Text>
            <Text style={styles.secondDiscountext}>
              %34{' '}
              <Image
                source={require('../../assets/icons/bottomarrow.png')}
                resizeMode="stretch"
                style={styles.bottomarrow}
              />
            </Text>
          </View>

          <Text style={styles.price}>425.40 TL</Text>
          <TouchableOpacity style={styles.addBasket}>
            <Text>SEPETE EKLE</Text>
          </TouchableOpacity>
        </View>

        </View>
        <View style={{width:"50%"}}>
        <View style={styles.slide}>
          <Image
            source={require('../../assets/image/home/superfiyat1.jpeg')}
            resizeMode="stretch"
            style={styles.sliderImage}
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
          <View style={styles.discount}>
            <Text style={styles.firstDiscountext}>649,00 TL </Text>
            <Text style={styles.secondDiscountext}>
              %34{' '}
              <Image
                source={require('../../assets/icons/bottomarrow.png')}
                resizeMode="stretch"
                style={styles.bottomarrow}
              />
            </Text>
          </View>

          <Text style={styles.price}>425.40 TL</Text>
          <TouchableOpacity style={styles.addBasket}>
            <Text>SEPETE EKLE</Text>
          </TouchableOpacity>
        </View>

        </View>
             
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
    width: '85%',
    fontSize: 16,
    height: '100%',
  },
  headerbody2: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    // height: '20%',
    padding:10,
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
  filterMenu:{
    flexDirection:"row",
    flexWrap:"wrap",
    justifyContent:"center",
    alignItems:"center",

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
});

export default Favorite;
