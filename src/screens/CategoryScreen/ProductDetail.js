import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Recommended from '../../component/category/Recommended';
import CategoryOffer from '../../component/home/CategoryOffer';
import Offer from '../../component/home/Offer';

const ProductDetail = () => {
  const [activeTab, setActiveTab] = useState('');

  const toggleTab = tabName => {
    if (activeTab === tabName) {
      setActiveTab('');
    } else {
      setActiveTab(tabName);
    }
  };

  const sizeData = ['38', '39', '40', '41', '42', '43'];
  const [sizeIndex, setSizeIndex] = useState(-1);
  const handlePressSize = index => {
    setSizeIndex(index);
  };

  const colorData = ['kahve', 'siyah', 'taba', 'bordo', 'beyaz'];
  const [colorIndex, setColorIndex] = useState(-1);
  const handlePressColor = index => {
    setColorIndex(index);
  };

  const aksesuarData = ['istiyorum', 'istemiyorum'];
  const [aksesuarIndex, setAksesuarIndex] = useState(-1);
  const handlePressAksesuar = index => {
    setAksesuarIndex(index);
  };
  return (
    <SafeAreaView style={{backgroundColor: 'white'}}>
      <ScrollView style={{height: '100%'}}>
        <Image
          source={require('../../assets/image/home/superfiyat2.jpeg')}
          style={styles.productImage}
        />

        <View style={styles.container}>
          <Text style={styles.product_title}>
            mekap policap süet çelik burunlu iş ayakkabısı
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 10,
            }}>
            <Text style={styles.pruduct_Type1}>157-01 S1P İŞÇİ AYAKKABISI</Text>
            <Text style={styles.pruduct_Type2}>Hangar</Text>
          </View>
          <View style={{flexDirection: 'row', marginTop: 5}}>
            {/* <View> */}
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
            {/* </View> */}
            <View
              style={{flexDirection: 'row', flex: 1, justifyContent: 'center'}}>
              <Text style={styles.score_text}>Stok:</Text>
              <Text style={styles.score}>100+ </Text>
            </View>
            <Text style={{flex: 1, textAlign: 'right', color: '#5b5b5b'}}>
              YS_1025411245
            </Text>
          </View>
          <View style={styles.shop}>
            <View style={styles.shop_container}>
              <Text style={styles.shop_title}>Satıcı:</Text>
              <Text style={styles.shop_name}>HERAPOR AYAKKABICILIK</Text>
            </View>
            <View style={styles.question_container}>
              <Text style={styles.question}>Soru Sor?</Text>
            </View>
          </View>
          <View style={styles.size_container}>
            <View style={styles.size_text_container}>
              <Text style={styles.size_text}>Beden</Text>
            </View>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              {sizeData.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handlePressSize(index)}
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: 98,
                    height: 42,
                    //   borderWidth: 1,
                    borderColor: '#e6e6e6',
                    marginHorizontal: 2,
                    borderRadius: 5,
                    shadowColor: '#000',
                    shadowOffset: {
                      width: 0,
                      height: 0,
                    },

                    shadowOpacity: 0.2,
                    shadowRadius: 5,
                    elevation: 3,
                  }}>
                  <Text>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.size_container}>
            <View style={styles.size_text_container}>
              <Text style={styles.size_text}>Renk</Text>
            </View>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              {colorData.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handlePressColor(index)}
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: 98,
                    height: 42,
                    //   borderWidth: 1,
                    borderColor: '#e6e6e6',
                    marginHorizontal: 2,
                    borderRadius: 5,
                    shadowColor: '#000',
                    shadowOffset: {
                      width: 0,
                      height: 0,
                    },

                    shadowOpacity: 0.2,
                    shadowRadius: 5,
                    elevation: 3,
                  }}>
                  <Text>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.size_container}>
            <View style={styles.size_text_container}>
              <Text style={styles.size_text}>Aksesuar</Text>
            </View>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              {aksesuarData.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handlePressAksesuar(index)}
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: 98,
                    height: 42,
                    //   borderWidth: 1,
                    borderColor: '#e6e6e6',
                    marginHorizontal: 2,
                    borderRadius: 5,
                    shadowColor: '#000',
                    shadowOffset: {
                      width: 0,
                      height: 0,
                    },

                    shadowOpacity: 0.2,
                    shadowRadius: 5,
                    elevation: 3,
                  }}>
                  <Text>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.modal_container}>
            <TouchableOpacity
              style={styles.modal_row}
              onPress={() => toggleTab('description')}>
              <Text style={styles.modal_text}>Ürün Açıklaması</Text>
              <Image
                source={require('../../assets/icons/next.png')}
                resizeMode="stretch"
                style={styles.nextIcon}
              />
            </TouchableOpacity>
            {activeTab === 'description' && (
              <View style={{flex: 1}}>
                <Text style={styles.product_text}>
                  Overguard Gl 110 s2 iş botu için ürün özellikleri
                </Text>
                <View style={{flexDirection:"row"}}>
                    <Text style={{flex:1,borderWidth:1,paddingHorizontal:5,borderColor:"#e6e6e6",fontWeight:"600",color:"black",fontSize:16}}>marka</Text>
                    <Text style={{flex:3,borderWidth:1,paddingHorizontal:5,borderColor:"#e6e6e6",color:"black"}}>Visam</Text>
                </View>
                <View style={{flexDirection:"row"}}>
                    <Text style={{flex:1,borderWidth:1,paddingHorizontal:5,borderColor:"#e6e6e6",fontWeight:"600",color:"black",fontSize:16}}>stok sayısı</Text>
                    <Text style={{flex:3,borderWidth:1,paddingHorizontal:5,borderColor:"#e6e6e6",color:"black"}}>20+</Text>
                </View>
                <View style={{flexDirection:"row"}}>
                    <Text style={{flex:1,borderWidth:1,paddingHorizontal:5,borderColor:"#e6e6e6",fontWeight:"600",color:"black",fontSize:16}}>renk</Text>
                    <Text style={{flex:3,borderWidth:1,paddingHorizontal:5,borderColor:"#e6e6e6",color:"black"}}>Beyaz</Text>
                </View>
                <View style={{flexDirection:"row"}}>
                    <Text style={{flex:1,borderWidth:1,paddingHorizontal:5,borderColor:"#e6e6e6",fontWeight:"600",color:"black",fontSize:16}}>ebat</Text>
                    <Text style={{flex:3,borderWidth:1,paddingHorizontal:5,borderColor:"#e6e6e6",color:"black"}}>120x180</Text>
                </View>
                <View style={{justifyContent:"center",alignItems:"center",margin:20}}>
                  <Text style={{marginBottom:5, color:"#4d4d4d",}}>
                    Overguard GL 110 İş Botu
                  </Text>
                  <Text style={{marginBottom:5, color:"#4d4d4d"}}>
                    EN 20345:2013 S2
                  </Text>
                  <Text style={{marginBottom:5, color:"#4d4d4d"}}>
                    1,80 - 2,00 mm Baskılı Deri ( su & yağ dayanımı)
                  </Text>
                  <Text style={{marginBottom:5, color:"#4d4d4d"}}>
                    Çelik Burun Koruyucu
                  </Text>
                  <Text style={{marginBottom:5, color:"#4d4d4d"}}>
                    Pu Enjeksiyon Taban
                  </Text>
                  <Text style={{marginBottom:5, color:"#4d4d4d"}}>
                    Antistatik
                  </Text>
                  <Text style={{marginBottom:5, color:"#5b5b5b"}}>
                    Antibakteriyel
                  </Text>
                  <Text style={{marginBottom:5, color:"#5b5b5b"}}>
                    Şok Emici Topuk Bölgesi
                  </Text>
                  <Text style={{marginBottom:5, color:"#5b5b5b"}}>
                    Kaymaya Dayanıklı Taban
                  </Text>
                </View>
              </View>
            )}

            <TouchableOpacity
              style={styles.modal_row}
              onPress={() => toggleTab('features')}>
              <Text style={styles.modal_text}>Ürün Özellikleri</Text>
              <Image
                source={require('../../assets/icons/next.png')}
                resizeMode="stretch"
                style={styles.nextIcon}
              />
            </TouchableOpacity>
            {activeTab === 'features' && (
              <View>
                <Text>Ürün Özellikleri İçeriği</Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.modal_row}
              onPress={() => toggleTab('questions')}>
              <Text style={styles.modal_text}>Ürün Soruları</Text>
              <Image
                source={require('../../assets/icons/next.png')}
                resizeMode="stretch"
                style={styles.nextIcon}
              />
            </TouchableOpacity>
            {activeTab === 'questions' && (
              <View>
                <Text>Ürün Soruları İçeriği</Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.modal_row}
              onPress={() => toggleTab('installment')}>
              <Text style={styles.modal_text}>Taksit Seçenekleri</Text>
              <Image
                source={require('../../assets/icons/next.png')}
                resizeMode="stretch"
                style={styles.nextIcon}
              />
            </TouchableOpacity>
            {activeTab === 'installment' && (
              <View>
                <Text>Taksit Seçenekleri İçeriği</Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.modal_row}
              onPress={() => toggleTab('cancel')}>
              <Text style={styles.modal_text}>İptal ve İade Koşulları</Text>
              <Image
                source={require('../../assets/icons/next.png')}
                resizeMode="stretch"
                style={styles.nextIcon}
              />
            </TouchableOpacity>
            {activeTab === 'cancel' && (
              <View>
                <Text>İptal ve İade Koşulları İçeriği</Text>
              </View>
            )}
          </View>
          <TouchableOpacity style={styles.question_buton}>
            <Image />
            <Text style={styles.question_text}>Değerlendir</Text>
          </TouchableOpacity>
          <View style={{flex: 1}}>
            <Text
              style={{
                margin: 10,
                fontSize: 18,
                fontWeight: '700',
                color: '#4d4d4d',
              }}>
              Benzer Ürünler
            </Text>
            <ScrollView horizontal style={{}}>
              <Recommended />
              <Recommended />
              <Recommended />
              <Recommended />
            </ScrollView>
          </View>

          <View style={{flex: 1}}>
            <Text
              style={{
                margin: 10,
                fontSize: 18,
                fontWeight: '700',
                color: '#4d4d4d',
              }}>
              Önerilenler
            </Text>
            <ScrollView horizontal style={{}}>
              <Recommended />
              <Recommended />
              <Recommended />
              <Recommended />
            </ScrollView>
          </View>

          <ScrollView horizontal style={styles.modal_container1}>
            <View style={styles.row}>
              <TouchableOpacity
                style={styles.modal_row1}
                onPress={() => toggleTab('description')}>
                <Text style={styles.modal_text}>Ürün Açıklaması</Text>
              </TouchableOpacity>
              {activeTab === 'description' && (
                <View style={{flex: 1}}>
                  <Text style={styles.product_text}>
                    Overguard Gl 110 s2 iş botu için ürün özellikleri
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.modal_row1}
                onPress={() => toggleTab('features')}>
                <Text style={styles.modal_text}>Ürün Özellikleri</Text>
              </TouchableOpacity>
              {activeTab === 'features' && (
                <View>
                  <Text>Ürün Özellikleri İçeriği</Text>
                </View>
              )}
            </View>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.modal_row1}
                onPress={() => toggleTab('questions')}>
                <Text style={styles.modal_text}>Ürün Soruları</Text>
              </TouchableOpacity>
              {activeTab === 'questions' && (
                <View>
                  <Text>Ürün Soruları İçeriği</Text>
                </View>
              )}
            </View>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.modal_row1}
                onPress={() => toggleTab('installment')}>
                <Text style={styles.modal_text}>Taksit Seçenekleri</Text>
              </TouchableOpacity>
              {activeTab === 'installment' && (
                <View>
                  <Text>Taksit Seçenekleri İçeriği</Text>
                </View>
              )}
            </View>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.modal_row1}
                onPress={() => toggleTab('cancel')}>
                <Text style={styles.modal_text}>İptal ve İade Koşulları</Text>
              </TouchableOpacity>
              {activeTab === 'cancel' && (
                <View>
                  <Text>İptal ve İade Koşulları İçeriği</Text>
                </View>
              )}
            </View>
          </ScrollView>
        </View>
      </ScrollView>
      <View style={styles.basket_container}>
        <Text>sepete ekle</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  productImage: {
    height: 250,
    width: '90%',
    margin: 10,
    // marginBottom: 10,
    resizeMode: 'cover',
    backgroundColor: 'yellow',
  },
  container: {
    margin: 10,
  },
  product_title: {
    color: '#4d4d4d',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 5,
  },
  pruduct_Type1: {
    color: '#4d4d4d',
    fontSize: 16,
    fontWeight: '700',
  },
  pruduct_Type2: {
    color: '#ff6000',
    fontSize: 14,
    fontWeight: '700',
  },

  star: {
    flexDirection: 'row',
    // marginLeft: 10,
    flex: 1,
  },
  nextIcon: {
    width: 30,
    height: 30,
    tintColor: '#4d4d4d',
  },
  starIcon: {
    tintColor: 'darkgrey',
    width: 18,
    height: 18,
    marginRight: 5,
  },
  score_text: {
    marginRight: 5,
    color: '#5b5b5b',
  },
  score: {
    color: '#33cc66',
  },
  shop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
    padding: 5,
  },
  shop_container: {
    flexDirection: 'row',
    backgroundColor: '#e8f8ff',
    flex: 3,
    padding: 10,
    borderBottomLeftRadius: 5,
    borderTopLeftRadius: 5,
  },
  shop_title: {
    fontSize: 14,
    fontWeight: '800',
  },
  shop_name: {
    color: '#006a80',
    marginLeft: 5,
    fontSize: 14,
    fontWeight: '700',
    color: '#006a80',
  },
  question_container: {
    flex: 1,
    backgroundColor: '#e6e6e6',
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  question: {
    fontWeight: '800',
    color: '#5b5b5b',
  },
  size_container: {
    flexDirection: 'row',

    marginTop: 15,
  },
  size_text: {
    marginRight: 10,
    color: '#4d4d4d',
    fontWeight: '700',
    width: 60,
  },
  size_text_container: {
    // paddingHorizontal:10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal_container: {
    paddingHorizontal: 15,
    marginVertical: 20,
    borderBottomWidth: 2,
    borderTopWidth: 2,
    paddingVertical: 10,
    borderBottomColor: 'lightgrey',
    borderTopColor: 'lightgrey',
  },
  modal_container1: {
    flexDirection:"row",
    paddingHorizontal: 15,
    marginVertical: 20,
    borderWidth:2,
    paddingVertical: 10,
    borderColor: 'lightgrey',
    borderRadius:5,
    
  },
  modal_row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  modal_row1: {
    margin:5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  modal_text: {
    color: '#4d4d4d',
    fontWeight: '700',
    fontSize: 16,
  },
  product_text: {
    marginVertical: 20,
    // color:"#5b5b5b",
    fontWeight: '700',
    fontSize: 16,
  },
  question_buton: {
    backgroundColor: '#ff6000',
    padding: 8,
    width: '30%',
    marginHorizontal: 5,
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  question_text: {
    color: 'white',
    fontWeight: '700',
  },
  //   basket_container:{
  //     position: 'absolute',
  //     left: 0,
  //     right: 0,
  //     bottom: 0,
  //     height: 50,
  //     backgroundColor: 'grey',
  //     alignItems: 'center',
  //     justifyContent: 'center',

  //   }
});

export default ProductDetail;
