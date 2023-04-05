import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  Text,
  TouchableOpacity,
} from 'react-native';
import Card from './Card';
import LinearGradient from 'react-native-linear-gradient';
import Favorite from './Favorite';
import Footyer from '../../component/home/Footyer';

const Basket = ({navigation}) => {
  const [priceModal, setPriceModal] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#fda13d', '#ff3d4e']}
        style={styles.gradient}
        start={{x: 0, y: 0.5}}
        end={{x: 1, y: 0.5}}>
        <Text style={{color: '#fff', fontSize: 18, fontWeight: '700'}}>
          Sepetim (2 ürün)
        </Text>
      </LinearGradient>
      <TouchableOpacity
        style={styles.header}
        onPress={() =>
          navigation.navigate('Basket', {
            screen: 'KuponlarimScreen',
          })
        }>
        <Image
          source={require('../../assets/icons/sepet/kupon.png')}
          resizeMode="contain"
          style={{
            width: 25,
            height: 25,
            marginRight: 10,
            tintColor: '#ff3d4e',
          }}
        />
        <Text style={styles.kupontext}>Kupon Kullan</Text>
      </TouchableOpacity>

      <ScrollView style={[styles.body, {opacity: priceModal ? 0.4 : 1}]}>
        <Card />
        <Text style={styles.favoritetext}>Favorilerine Eklediklerin</Text>
        <Favorite />
        <Text style={styles.favoritetext}>En Son İncelediğin Ürünler</Text>
        <Favorite />
        <View style={styles.cizgisecond} />
        <Footyer visible={false} />
      </ScrollView>

      {priceModal && (
        <View style={styles.priceDetail}>
          <View style={styles.cizgi} />
          <View style={styles.priceDetailInfo}>
            <View style={styles.priceDetailInfoExtra}>
              <Text style={styles.priceDetailInfoExtralabel}>Kargo</Text>
              <Text style={styles.priceDetailInfoExtraprice}>+50,00 TL</Text>
            </View>

            <View style={styles.priceDetailInfoExtra}>
              <Text style={styles.priceDetailInfoExtralabel}>Ürünler</Text>
              <Text style={styles.priceDetailInfoExtraprice}>3.700,00 tL</Text>
            </View>
          </View>
          <View style={styles.kuponcontainer}>
            <Text style={styles.priceDetailInfoExtralabel}>Kupon</Text>
            <Text style={styles.kupon}>-100</Text>
          </View>
        </View>
      )}

      <View style={styles.footer}>
        <View>
          <TouchableOpacity onPress={() => setPriceModal(!priceModal)}>
            <Text style={{color: '#ff3d4e'}}>Sipariş Detayı</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.flex}
            onPress={() => setPriceModal(!priceModal)}>
            <Text style={styles.price}>3600,00 TL</Text>
            <Image
              source={
                priceModal
                  ? require('../../assets/icons/down.png')
                  : require('../../assets/icons/up.png')
              }
              resizeMode="contain"
              style={{
                width: 15,
                height: 15,
                marginLeft: 10,
                tintColor: '#ff3d4e',
              }}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate('Basket', {
              screen: 'PayScreen',
            })
          }>
          <Text style={styles.buttontext}>Alışverişi Tamamla</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  body: {
    flex: 1,
    marginBottom: 10,
    marginTop: 10,
    padding: 10,
  },
  gradient: {
    width: '100%',
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  },
  favoritetext: {
    color: 'grey',
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 20,
    marginLeft: 15,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    marginTop: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -5,
    },
    shadowOpacity: 0.24,
    shadowRadius: 2.27,
    elevation: 10,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#ff6000',
    padding: 10,
    borderRadius: 5,
  },
  buttontext: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  flex: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  priceDetail: {
    borderBottomWidth: 1,
    borderColor: 'lightgrey',
    padding: 10,
    zIndex: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -10,
    },
    shadowOpacity: 0.14,
    shadowRadius: 2.27,
    elevation: 10,
    backgroundColor: '#fff',
  },
  priceDetailInfo: {
    borderBottomWidth: 1,
    borderColor: 'lightgrey',
    padding: 15,
    borderRadius: 10,
  },
  priceDetailInfoExtra: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  priceDetailInfoExtralabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  kupon: {
    color: 'green',
  },
  kuponcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
  },
  cizgi: {
    borderWidth: 2,
    alignSelf: 'center',
    borderColor: 'lightgrey',
    width: 60,
    borderRadius: 20,
  },
  header: {
    flexDirection: 'row',
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    alignSelf: 'center',
    borderRadius: 5,
    marginTop: 10,
  },
  kupontext: {
    color: '#ff3d4e',
    fontSize: 14,
    fontWeight: 'bold',
  },
  cizgisecond: {
    width: '100%',
    borderWidth: 1,
    borderColor: 'lightgrey',
    marginTop: 10,
  },
});

export default Basket;


// import { SafeAreaView, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
// import BasketCard from '../../component/basket/BasketCard';

// const Basket = () => {
//   return (
//     <SafeAreaView style={styles.container}>     
//       <TouchableOpacity style={styles.kuponBtn}>
//         <Image
//           source={require('../../assets/icons/sepet/kupon.png')}
//           resizeMode="contain"
//           style={{
//             width: 25,
//             height: 25,
//             marginRight: 10,
//             tintColor: '#ff3d4e',
//           }}
//         />
//         <Text style={styles.kupontext}>Kupon Kullan</Text>
//       </TouchableOpacity>
//       <BasketCard />
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container:{
//     flex:1,
//     flexDirection:'column',
//     marginHorizontal:5,
//     marginTop:10,
//     backgroundColor:'white',

//   },
//   kuponBtn: {   
//     backgroundColor: '#fff',
//     padding: 10,
//     alignItems: 'flex-start',
//     borderRadius: 10,
//     justifyContent: 'flex-start',
//     flexDirection: 'row',
//     borderColor:'red',
//     borderWidth:1,
//     borderColor: '#fda13d',
//   },
//   kupontext: {
//     fontSize: 16,
//     color:'#ff3d4e',
//     fontWeight:'bold',
//   },
// });

// export default Basket;
