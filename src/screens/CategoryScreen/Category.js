import React, {useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const Category = ({navigation}) => {
  const [number, setNumber] = useState(1);
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.boxLeft}>
        <TouchableOpacity
          onPress={() => setNumber(1)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 1 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/yapi_malzemeleri.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 1 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 1 ? '#ff6000' : '#252525'},
            ]}>
            Yapı Malzemeleri
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setNumber(2)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 2 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/ev_yasam.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 2 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 2 ? '#ff6000' : '#252525'},
            ]}>
            Ev Yaşam
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setNumber(3)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 3 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/elektronik_beyaz_esya.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 3 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 3 ? '#ff6000' : '#252525'},
            ]}>
            Elektronik Beyaz Eşya
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setNumber(4)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 4 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/aydinlatma_elektrik.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 4 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 4 ? '#ff6000' : '#252525'},
            ]}>
            Aydınlatma Elektirik
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setNumber(5)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 5 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/hirdavat_oto.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 5 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 5 ? '#ff6000' : '#252525'},
            ]}>
            Hırdavat Otomotiv
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setNumber(6)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 6 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/bahce_petshop.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 6 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 6 ? '#ff6000' : '#252525'},
            ]}>
            Bahçe Pet Shop
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setNumber(7)}
          style={[
            styles.card,
            {borderWidth: 1, borderColor: number === 7 ? '#ff6000' : '#fff'},
          ]}>
          <Image
            source={require('../../assets/icons/home/spor_outdoor.png')}
            resizeMode="contain"
            style={{
              width: 35,
              height: 35,
              tintColor: number === 7 ? '#ff6000' : '#252525',
            }}
          />
          <Text
            style={[
              styles.categoryname,
              {color: number === 7 ? '#ff6000' : '#252525'},
            ]}>
            Spor Outdoor
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.boxRight}>
        <ScrollView style={{flex: 1}}>
          <View
            style={{flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20}}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Category', {
                  screen: 'Kategori Detayı',
                  params: {
                    id: 1,
                  },
                })
              }
              style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/eviyeler.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Eviyeler</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Category', {
                  screen: 'Kategori Detayı',
                  params: {
                    id: 1,
                  },
                })
              }
              style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/bataryavemusluk.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Batarya Musluk</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Category', {
                  screen: 'Kategori Detayı',
                  params: {
                    id: 1,
                  },
                })
              }
              style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/vitrifiyeurunleri.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Vitrifiye Ürünler</Text>
            </TouchableOpacity>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/dussetleri.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Duş Setleri</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/banyovemutfakaksesuarları.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>
                Banyo & Mutfak Aksesuarları
              </Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/boya.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Boya</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/boyaincelticileri.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Boya İncelticiler</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/vernikvecila.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Vernik & Cila</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/astarlar.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Astarlar</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/macunlar.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Macunlar</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/uygulamamalzemeleri.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Uygulama Malzemeleri</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/kapıvepencere.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Kapı & Pencere</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/sıhhitesisat.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Sıhhi Tesisat</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/radyo.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Radyatör & Havlupan</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/elektriktesisat.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Elektirik Tesisat</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/dogalgaztesisat.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Doğalgaz Tesisat</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/zeminveduvarkaplama.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Zemin & Duvar Kaplamaları</Text>
            </View>
            <View style={styles.cardContainer}>
              <View style={styles.card1}>
                <Image
                  source={require('../../assets/image/category/yapikimyasallari.webp')}
                  resizeMode="stretch"
                  style={styles.image}
                />
              </View>
              <Text style={styles.categoryname}>Yapı Kimyasalları</Text>
            </View>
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
    marginBottom: 10,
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
  boxRight: {
    flex: 3,
    backgroundColor: '#fff',
    marginTop: 10,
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
