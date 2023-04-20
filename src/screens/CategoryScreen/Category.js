import React, {useState, useEffect} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

const Category = ({navigation}) => {
  const [number, setNumber] = useState(1073);
  const [categoryList, setCategorylist] = useState([]);
  const [category, setCategory] = useState();

  const getCategoryList = async () => {
    try {
      const response = await fetch(
        'https://enigma.yapisepeti.com.tr/api/Mainmenu',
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
        setCategorylist(result.categories);
      }
    } catch (error) {
      console.log('CATEGORY  ' + error);
    }
  };

  useEffect(() => {
    getCategoryList();
  }, []);

  useEffect(() => {
    const firstCategories = categoryList.find(
      category => category.category_id === '1073',
    );
    setCategory(firstCategories);
  }, [categoryList]);

  const filterCategory = async number => {
    const categorys = categoryList.find(item => {
      return item.category_id == number;
    });
    setCategory(categorys);
    setNumber(number);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.boxLeft}>
        <TouchableOpacity
          onPress={() => filterCategory(1073)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 1073 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/yapi_malzemeleri.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 1073 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 1073 ? '#ff6000' : '#252525'},
            ]}>
            Yapı Malzemeleri
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => filterCategory(1069)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 1069 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/ev_yasam.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 1069 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 1069 ? '#ff6000' : '#252525'},
            ]}>
            Ev Yaşam
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => filterCategory(1071)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 1071 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/elektronik_beyaz_esya.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 1071 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 1071 ? '#ff6000' : '#252525'},
            ]}>
            Elektronik Beyaz Eşya
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => filterCategory(1072)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 1072 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/aydinlatma_elektrik.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 1072 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 1072 ? '#ff6000' : '#252525'},
            ]}>
            Aydınlatma Elektirik
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => filterCategory(1074)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 1074 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/hirdavat_oto.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 1074 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 1074 ? '#ff6000' : '#252525'},
            ]}>
            Hırdavat Otomotiv
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => filterCategory(1067)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 1067 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/bahce_petshop.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 1067 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 1067 ? '#ff6000' : '#252525'},
            ]}>
            Bahçe Pet Shop
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => filterCategory(3508)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 3508 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/spor_outdoor.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 3508 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 3508 ? '#ff6000' : '#252525'},
            ]}>
            Spor Outdoor
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.boxRight}>
        {category ? (
          <ScrollView style={{flex: 1}}>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                marginBottom: 20,
              }}>
              {category.parents.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() =>
                    navigation.navigate('Category', {
                      screen: 'Kategori Detayı',
                      params: {
                        id: item.category_id,
                        name: item.name,
                      },
                    })
                  }
                  style={styles.cardContainer}>
                  <View style={styles.card1}>
                    <Image
                      source={{uri: item.image}}
                      resizeMode="stretch"
                      style={styles.image}
                    />
                  </View>
                  <Text style={styles.categoryname}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Category', {
                  screen: 'Kategori Detayı',
                  params: {
                    id: 1,
                  },
                })
              }>
              <Text style={styles.alttext}>Tümünü Gör</Text>
            </TouchableOpacity>
          </ScrollView>
        ) : (
          <View
            style={{
              width: '100%',
              height: '100%',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <ActivityIndicator size="large" color="#ff6000" />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 4,
    backgroundColor: '#fff',
    flexDirection: 'row',
  },
  boxLeft: {
    flex: 1,
    padding: 10,
    marginBottom: 0,
    backgroundColor:"#c0c0c0"
  },
  boxRight: {
    flex: 3,
    backgroundColor: '#fff',
    backgroundColor:"#e6e6e6"
  },
  card: {
    width: 90,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.32,
    shadowRadius: 3.46,
    elevation: 9,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
    padding: 5,
  },
  categoryname: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 10,
    color: '#252525',
    fontWeight: 'bold',
  },
 
  cardContainer: {
    width: 70,
    height: 70,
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
    marginBottom: 60,
  },
  card1: {
    width: '100%',
    height: '100%',
    margin: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  alttext: {
    marginTop: 20,
    alignSelf: 'center',
    marginBottom: 20,
    fontSize: 16,
    fontWeight: '600',
    color: '#ff6000',
    textDecorationLine: 'underline',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
});

export default Category;
