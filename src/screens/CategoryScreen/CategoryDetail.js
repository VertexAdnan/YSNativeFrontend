import React, {useRef, useState, useEffect} from 'react';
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
import LinearGradient from 'react-native-linear-gradient';

const API_BASE_URL = 'https://enigma.yapisepeti.com.tr/api/category';

const fetchProducts = async (id, page) => {
  const url = `${API_BASE_URL}?path=${id}&page=${page}`;
  const response = await fetch(url);
  const data = await response.json();
  return data;
};

const CategoryDetail = ({route, navigation}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const scrollViewRef = useRef(null);
  const {id, name} = route.params || {};
  const [categories, setCategories] = useState([]);
  // const [productList, setProductlist] = useState([]);

  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);

  const getTopCategory = async id => {
    try {
      const response = await fetch(
        `https://enigma.yapisepeti.com.tr/api/category/categoryFilter?path=${id}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Error! status: ${response.status}`);
      }
      const result = await response.json();
      if (result) {
        setCategories(result.categories);
      }
    } catch (error) {
      console.log('CATEGORY  ' + error);
    }
  };

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchProducts(id, page);
      if (data.products.length > 0) {
        setProducts(prevProducts => [...prevProducts, ...data.products]);
        setPage(prevPage => prevPage + 1);
      }
    };
    loadProducts();
  }, [id, page]);

  useEffect(() => {
    getTopCategory(id);
  }, [id]);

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

  const filtered = async (id, page) => {
    setProducts([]);
    const data = await fetchProducts(id, page);
    if (data.products.length > 0) {
      setProducts(prevProducts => [...prevProducts, ...data.products]);
      setPage(prevPage => prevPage + 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#fda13d', '#ff3d4e']}
        style={styles.gradient}
        start={{x: 0, y: 0.5}}
        end={{x: 1, y: 0.5}}>
        <Text></Text>
        <Text style={{color: '#fff', fontSize: 18, fontWeight: '700'}}>
          {name}({id})
        </Text>
        <TouchableOpacity onPress={handlePrevButton}>
          <Image
            source={require('../../assets/icons/paylas2.png')}
            resizeMode="contain"
            style={{
              width: 22,
              height: 22,
              // marginRight:15,
              tintColor: '#fff',
            }}
          />
        </TouchableOpacity>
      </LinearGradient>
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
              placeholder="Ürün,Kategori veya Mağaza ara"
              autoCapitalize="characters"
              placeholderTextColor={'grey'}
              numberOfLines={1}
            />
          </View>
        </View>
        <View style={styles.headerbody2}>
          <View style={styles.icongroup}>
            <Image
              source={require('../../assets/icons/filter.png')}
              resizeMode="contain"
              style={{
                width: 17,
                height: 17,
                marginRight: 5,
              }}
            />
            <Text style={styles.icontext}>Hızlı Filitre</Text>
          </View>
          <View
            style={{
              borderWidth: 1,
              width: 1,
              height: '70%',
              borderColor: 'lightgrey',
            }}
          />
          <View style={styles.icongroup}>
            <Image
              source={require('../../assets/icons/sirala.png')}
              resizeMode="contain"
              style={{
                width: 17,
                height: 17,
                marginRight: 5,
              }}
            />
            <Text style={styles.icontext}>Kampanyalılar</Text>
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
              <TouchableOpacity
                onPress={() => filtered(category.category_id, 1)}
                key={index}
                style={styles.ickategoricard}>
                <Text>{category.name}</Text>
              </TouchableOpacity>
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
          {products &&
            products.map((item, index) => (
              <TouchableOpacity
                key={index}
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
                  source={{uri: item.thumb}}
                  resizeMode="stretch"
                  style={styles.productImage}
                />
                <Text numberOfLines={2} style={styles.productname}>
                  {item.name}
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
                {item.discounted === true ? (
                  <>
                    <View style={styles.discount}>
                      <Text style={styles.firstDiscountext}>{item.price}</Text>
                      <Text style={styles.secondDiscountext}>
                        %{item.discountRate}
                      </Text>
                    </View>
                    <Text style={[styles.price, {color: '#008000'}]}>
                      {item.special}
                    </Text>
                  </>
                ) : (
                  <Text style={styles.price}>{item.price}</Text>
                )}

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
            ))}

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
  gradient: {
    width: '100%',
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
  },

  header: {
    width: '100%',
    height: 120,
  },
  headerbody1: {
    width: '100%',
    flexDirection: 'row',
    height: '60%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  boxtwo: {
    backgroundColor: '#fff',
    padding: 5,
    margin: 10,
    borderRadius: 5,
    flexDirection: 'row',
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
    width: '90%',
    fontSize: 16,
    height: '100%',
  },
  headerbody2: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: '40%',
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    backgroundColor: '#fff',
    alignSelf: 'center',
    borderRadius: 5,
  },
  icongroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icontext: {
    color: '#5b5b5b',
    fontSize: 14,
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
});

export default CategoryDetail;
