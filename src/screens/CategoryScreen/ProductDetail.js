import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Modal
} from 'react-native';
import Recommended from '../../component/category/Recommended';
import CategoryOffer from '../../component/home/CategoryOffer';
import Offer from '../../component/home/Offer';
import Navigation from '../../component/Navigation';
import ProductContent from '../ProductDetailScreen/ProductContent';
import LinearGradient from 'react-native-linear-gradient';
import Evaluate from '../ProductDetailScreen/Evaluate';

const ProductDetail = ({navigation}) => {

   // Q olanlar soru sora ait
   const [modalVisible, setModalVisible] = useState(false);
   
    const handleOpenModal = () => {
     setModalVisible(true);
   }
    
   const handleCloseModal = () => {
     setModalVisible(false);
   }
  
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
        <View style={{position:"relative"}}>
          <View style={{flexDirection:"row",justifyContent:"space-between",position:"absolute",zIndex:1,width:"100%",padding:10}}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image
            source={require('../../assets/icons/back-geri.png')}
            resizeMode="contain"
            style={{width:40,height:40}}
            />
            </TouchableOpacity>
           <TouchableOpacity>
           <Image
            style={{width:40,height:40}}
            resizeMode="contain"
            source={require('../../assets/icons/share-paylas.png')}
            />
           </TouchableOpacity>
          </View>
        <Image
          source={require('../../assets/image/home/superfiyat2.jpeg')}
          style={styles.productImage}
        />
        </View>
        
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
            <TouchableOpacity style={styles.shop_container} onPress={() => {navigation.navigate('Satıcı')}}>
              <Text style={styles.shop_title}>Satıcı:</Text>
              <Text style={styles.shop_name}>HERAPOR AYAKKABICILIK</Text>
            </TouchableOpacity>
            <View style={styles.question_container}>
              <Text style={styles.question}>Soru Sor?</Text>
            </View>
          </View>
          <View style={styles.size_container}>
            <View style={styles.size_text_container}>
              <Text style={styles.size_t}>Beden</Text>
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
                  style={[
                    styles.size_button,
                    sizeIndex === index && styles.active_size_button,
                  ]}

                  // style={{
                  //   justifyContent: 'center',
                  //   alignItems: 'center',
                  //   width: 98,
                  //   height: 42,
                  //   //   borderWidth: 1,
                  //   borderColor: '#e6e6e6',
                  //   marginHorizontal: 2,
                  //   borderRadius: 5,
                  //   shadowColor: '#000',
                  //   shadowOffset: {
                  //     width: 0,
                  //     height: 0,
                  //   },

                  //   shadowOpacity: 0.2,
                  //   shadowRadius: 5,
                  //   elevation: 3,
                  // }}
                >
                  <Text>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.size_container}>
            <View style={styles.size_text_container}>
              <Text style={styles.size_t}>Renk</Text>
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
                  // style={{
                  //   justifyContent: 'center',
                  //   alignItems: 'center',
                  //   width: 98,
                  //   height: 42,
                  //   //   borderWidth: 1,
                  //   borderColor: '#e6e6e6',
                  //   marginHorizontal: 2,
                  //   borderRadius: 5,
                  //   shadowColor: '#000',
                  //   shadowOffset: {
                  //     width: 0,
                  //     height: 0,
                  //   },
                  // borderWidth: sizeIndex === index ? 1 : null,
                  // borderColor: sizeIndex === index ? "orange" : null,

                  //   shadowOpacity: 0.2,
                  //   shadowRadius: 5,
                  //   elevation: 3,
                  // }}

                  style={[
                    styles.size_button,
                    colorIndex === index && styles.active_size_button,
                  ]}>
                  <Text>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.size_container}>
            <View style={styles.size_text_container}>
              <Text style={styles.size_t}>Aksesuar</Text>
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
                  style={[
                    styles.size_button,
                    aksesuarIndex === index && styles.active_size_button,
                  ]}
                  // style={{
                  //   justifyContent: 'center',
                  //   alignItems: 'center',
                  //   width: 98,
                  //   height: 42,
                  //   //   borderWidth: 1,
                  //   borderColor: '#e6e6e6',
                  //   marginHorizontal: 2,
                  //   borderRadius: 5,
                  //   shadowColor: '#000',
                  //   shadowOffset: {
                  //     width: 0,
                  //     height: 0,
                  //   },

                  //   shadowOpacity: 0.2,
                  //   shadowRadius: 5,
                  //   elevation: 3,
                  // }}
                >
                  <Text>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.modal_container}>
            <TouchableOpacity
              style={styles.modal_row}
              onPress={() => {
                toggleTab('description');
                navigation.navigate('Urun Icerigi');
              }}>
              <Text style={styles.modal_text}>Ürün Açıklaması</Text>
              <Image
                source={require('../../assets/icons/next.png')}
                resizeMode="stretch"
                style={styles.nextIcon}
              />
            </TouchableOpacity>
            {/* {activeTab === 'description' && (
              <View style={{flex: 1}}>
                <Text style={styles.product_text}>
                  Overguard Gl 110 s2 iş botu için ürün özellikleri
                </Text>
                <View style={{flexDirection: 'row'}}>
                  <Text
                    style={{
                      flex: 1,
                      borderWidth: 1,
                      paddingHorizontal: 5,
                      borderColor: '#e6e6e6',
                      fontWeight: '600',
                      color: 'black',
                      fontSize: 16,
                    }}>
                    marka
                  </Text>
                  <Text
                    style={{
                      flex: 3,
                      borderWidth: 1,
                      paddingHorizontal: 5,
                      borderColor: '#e6e6e6',
                      color: 'black',
                    }}>
                    Visam
                  </Text>
                </View>
                <View style={{flexDirection: 'row'}}>
                  <Text
                    style={{
                      flex: 1,
                      borderWidth: 1,
                      paddingHorizontal: 5,
                      borderColor: '#e6e6e6',
                      fontWeight: '600',
                      color: 'black',
                      fontSize: 16,
                    }}>
                    stok sayısı
                  </Text>
                  <Text
                    style={{
                      flex: 3,
                      borderWidth: 1,
                      paddingHorizontal: 5,
                      borderColor: '#e6e6e6',
                      color: 'black',
                    }}>
                    20+
                  </Text>
                </View>
                <View style={{flexDirection: 'row'}}>
                  <Text
                    style={{
                      flex: 1,
                      borderWidth: 1,
                      paddingHorizontal: 5,
                      borderColor: '#e6e6e6',
                      fontWeight: '600',
                      color: 'black',
                      fontSize: 16,
                    }}>
                    renk
                  </Text>
                  <Text
                    style={{
                      flex: 3,
                      borderWidth: 1,
                      paddingHorizontal: 5,
                      borderColor: '#e6e6e6',
                      color: 'black',
                    }}>
                    Beyaz
                  </Text>
                </View>
                <View style={{flexDirection: 'row'}}>
                  <Text
                    style={{
                      flex: 1,
                      borderWidth: 1,
                      paddingHorizontal: 5,
                      borderColor: '#e6e6e6',
                      fontWeight: '600',
                      color: 'black',
                      fontSize: 16,
                    }}>
                    ebat
                  </Text>
                  <Text
                    style={{
                      flex: 3,
                      borderWidth: 1,
                      paddingHorizontal: 5,
                      borderColor: '#e6e6e6',
                      color: 'black',
                    }}>
                    120x180
                  </Text>
                </View>
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: 20,
                  }}>
                  <Text style={{marginBottom: 5, color: '#4d4d4d'}}>
                    Overguard GL 110 İş Botu
                  </Text>
                  <Text style={{marginBottom: 5, color: '#4d4d4d'}}>
                    EN 20345:2013 S2
                  </Text>
                  <Text style={{marginBottom: 5, color: '#4d4d4d'}}>
                    1,80 - 2,00 mm Baskılı Deri ( su & yağ dayanımı)
                  </Text>
                  <Text style={{marginBottom: 5, color: '#4d4d4d'}}>
                    Çelik Burun Koruyucu
                  </Text>
                  <Text style={{marginBottom: 5, color: '#4d4d4d'}}>
                    Pu Enjeksiyon Taban
                  </Text>
                  <Text style={{marginBottom: 5, color: '#4d4d4d'}}>
                    Antistatik
                  </Text>
                  <Text style={{marginBottom: 5, color: '#5b5b5b'}}>
                    Antibakteriyel
                  </Text>
                  <Text style={{marginBottom: 5, color: '#5b5b5b'}}>
                    Şok Emici Topuk Bölgesi
                  </Text>
                  <Text style={{marginBottom: 5, color: '#5b5b5b'}}>
                    Kaymaya Dayanıklı Taban
                  </Text>
                </View>
              </View>
            )} */}

            {/* <TouchableOpacity
              style={styles.modal_row}
              onPress={() => {toggleTab('features');  navigation.navigate('Urun Icerigi', { layoutIndex: 1 })}}>
              <Text style={styles.modal_text}></Text>
              <Image
                source={require('../../assets/icons/next.png')}
                resizeMode="stretch"
                style={styles.nextIcon}
              />
            </TouchableOpacity> */}
            {/* {activeTab === 'features' && (
              <View>
                <Text>Ürün Özellikleri İçeriği</Text>
              </View>
            )} */}

            <TouchableOpacity
              style={styles.modal_row}
              onPress={() => {
                toggleTab('questions');
                navigation.navigate('Urun Icerigi', { layoutIndex:2});
              }}>
              <Text style={styles.modal_text}>Ürün Soruları</Text>
              <Image
                source={require('../../assets/icons/next.png')}
                resizeMode="stretch"
                style={styles.nextIcon}
              />
            </TouchableOpacity>
            {/* {activeTab === 'questions' && (
              <ScrollView>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottomWidth: 2,
                    borderBottomColor: 'lightgrey',
                    paddingBottom: 5,
                  }}>
                  <Text style={styles.product_question_text}>
                    Ürüne Toplam (47) Soru Soruldu
                  </Text>
                  <TouchableOpacity style={styles.question_buton_container} onPress={() => navigation.navigate('Satıcıya Sor')}>
                    <View style={styles.border}>
                      <Image
                        source={require('../../assets/icons/saticiyaSor.png')}
                        resizeMode="contain"
                        style={styles.question_Icon}
                      />
                      <Text style={styles.product_question_buton}>
                        Satıcıya Sor?
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
                <View style={{marginVertical: 10}}>
                  <View style={{marginVertical: 5}}>
                    <Text
                      style={{
                        marginLeft: 10,
                        color: '#4d4d4d',
                        fontSize: 16,
                        fontWeight: '700',
                      }}>
                      C**** Y****
                    </Text>
                    <Text
                      style={{
                        marginLeft: 10,
                        color: '#4d4d4d',
                        fontSize: 16,
                        fontWeight: '700',
                      }}>
                      Bu ürün kaç günde kargoya verilir?
                    </Text>
                  </View>
                  <View style={{marginVertical: 5}}>
                    <Text
                      style={{
                        marginLeft: 10,
                        color: '#006a80',
                        fontSize: 16,
                        fontWeight: '500',
                      }}>
                      Satıcı
                    </Text>
                    <Text
                      style={{
                        paddingLeft: 10,
                        color: '#4d4d4d',
                        fontSize: 14,
                        backgroundColor: '#e6e6e6',
                        borderRadius: 5,
                        padding: 10,
                      }}>
                      Bu ürün en geç 3 iş günü olan Cumartesi günü akşam 15:00
                      de kargoya verilecektir.
                    </Text>
                  </View>
                </View>
                <View style={{marginVertical: 10}}>
                  <View style={{marginVertical: 5}}>
                    <Text
                      style={{
                        marginLeft: 10,
                        color: '#4d4d4d',
                        fontSize: 16,
                        fontWeight: '700',
                      }}>
                      C**** Y****
                    </Text>
                    <Text
                      style={{
                        marginLeft: 10,
                        color: '#4d4d4d',
                        fontSize: 16,
                        fontWeight: '700',
                      }}>
                      Bu ürün kaç günde kargoya verilir?
                    </Text>
                  </View>
                  <View style={{marginVertical: 5}}>
                    <Text
                      style={{
                        marginLeft: 10,
                        color: '#006a80',
                        fontSize: 16,
                        fontWeight: '500',
                      }}>
                      Satıcı
                    </Text>
                    <Text
                      style={{
                        paddingLeft: 10,
                        color: '#4d4d4d',
                        fontSize: 14,
                        backgroundColor: '#e6e6e6',
                        borderRadius: 5,
                        padding: 10,
                      }}>
                      Bu ürün en geç 3 iş günü olan Cumartesi günü akşam 15:00
                      de kargoya verilecektir.
                    </Text>
                  </View>
                </View>
              </ScrollView>
            )} */}

            <TouchableOpacity
              style={styles.modal_row}
              onPress={() => {
                toggleTab('installment'), 
                navigation.navigate('Urun Icerigi', { layoutIndex:1});
              }}>
              <Text style={styles.modal_text}>Taksit Seçenekleri</Text>
              <Image
                source={require('../../assets/icons/next.png')}
                resizeMode="stretch"
                style={styles.nextIcon}
              />
            </TouchableOpacity>
            {/* {activeTab === 'installment' && (
              <View>
                <Text style={{textAlign: 'center', margin: 10}}>
                  Banka Logo
                </Text>
                <View>
                  <View style={styles.pay_container}>
                    <Text style={styles.pay_text1}></Text>
                    <Text style={styles.pay_text1}>Taksit Tutarı</Text>
                    <Text style={styles.pay_text1}>Toplam Tutar</Text>
                  </View>
                  <View style={styles.pay_container2}>
                    <Text style={styles.pay_text2}>Peşin</Text>
                    <Text style={styles.pay_text2}>10.900,00 TL</Text>
                    <Text style={styles.pay_text2}>10.900,00 TL</Text>
                  </View>
                  <View style={styles.pay_container3}>
                    <Text style={styles.pay_text3}>2</Text>
                    <Text style={styles.pay_text3}>5.450,00 TL</Text>
                    <Text style={styles.pay_text3}>10.900,00 TL</Text>
                  </View>
                  <View style={styles.pay_container2}>
                    <Text style={styles.pay_text2}>3</Text>
                    <Text style={styles.pay_text2}>3.633,33 TL</Text>
                    <Text style={styles.pay_text2}>10.900,00 TL</Text>
                  </View>
                  <View style={styles.pay_container3}>
                    <Text style={styles.pay_text3}>2+2</Text>
                    <Text style={styles.pay_text3}>2.725,00 TL</Text>
                    <Text style={styles.pay_text3}>10.900,00 TL</Text>
                  </View>
                  <View style={styles.pay_container2}>
                    <Text style={styles.pay_text2}>3+2</Text>
                    <Text style={styles.pay_text2}>2.180,00 TL</Text>
                    <Text style={styles.pay_text2}>10.900,00 TL</Text>
                  </View>
                </View>
                <Text style={{textAlign: 'center', margin: 10}}>
                  Banka Logo
                </Text>
                <View>
                  <View style={styles.pay_container}>
                    <Text style={styles.pay_text1}></Text>
                    <Text style={styles.pay_text1}>Taksit Tutarı</Text>
                    <Text style={styles.pay_text1}>Toplam Tutar</Text>
                  </View>
                  <View style={styles.pay_container2}>
                    <Text style={styles.pay_text2}>Peşin</Text>
                    <Text style={styles.pay_text2}>10.900,00 TL</Text>
                    <Text style={styles.pay_text2}>10.900,00 TL</Text>
                  </View>
                  <View style={styles.pay_container3}>
                    <Text style={styles.pay_text3}>2</Text>
                    <Text style={styles.pay_text3}>5.450,00 TL</Text>
                    <Text style={styles.pay_text3}>10.900,00 TL</Text>
                  </View>
                  <View style={styles.pay_container2}>
                    <Text style={styles.pay_text2}>3</Text>
                    <Text style={styles.pay_text2}>3.633,33 TL</Text>
                    <Text style={styles.pay_text2}>10.900,00 TL</Text>
                  </View>
                  <View style={styles.pay_container3}>
                    <Text style={styles.pay_text3}>2+2</Text>
                    <Text style={styles.pay_text3}>2.725,00 TL</Text>
                    <Text style={styles.pay_text3}>10.900,00 TL</Text>
                  </View>
                  <View style={styles.pay_container2}>
                    <Text style={styles.pay_text2}>3+2</Text>
                    <Text style={styles.pay_text2}>2.180,00 TL</Text>
                    <Text style={styles.pay_text2}>10.900,00 TL</Text>
                  </View>
                </View>
              </View>
            )} */}

            <TouchableOpacity
              style={styles.modal_row}
              onPress={() => {
                toggleTab('cancel');
                navigation.navigate('Urun Icerigi', { layoutIndex:5});
              }}>
              <Text style={styles.modal_text}>İptal ve İade Koşulları</Text>
              <Image
                source={require('../../assets/icons/next.png')}
                resizeMode="stretch"
                style={styles.nextIcon}
              />
            </TouchableOpacity>
            {/* {activeTab === 'cancel' && (
              <View>
                <Text>İptal ve İade Koşulları İçeriği</Text>
              </View>
            )} */}
          </View>
          <TouchableOpacity
            style={styles.question_buton}
            onPress={handleOpenModal}>
            <Image />
            <Text style={styles.question_text}>Değerlendir</Text>
          </TouchableOpacity>
          <Modal
              animationType="slide"
              transparent={true}
              visible={modalVisible}
              onRequestClose={() => {
                setModalVisible(false);
              }}>
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                }}>
                  <Evaluate setModalVisible2= {setModalVisible}/>
                  </View>
                  </Modal>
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

          <View>
            <Text style={{flex: 1, height: 60}}></Text>
          </View>
        </View>
      </ScrollView>
      <View style={styles.bottomView}>
        <View
          style={{
            alignItems: 'center',
            marginVertical: 10,
          }}>
          <Text style={{textDecorationLine: 'line-through', fontWeight: '700'}}>
            1690,00 TL
          </Text>
          <Text style={styles.priceText}>1490,00 TL</Text>
        </View>
        <View style={{marginTop: -20}}>
          <Image
            source={require('../../assets/icons/kargo.png')}
            resizeMode="contain"
            style={styles.kargoIcon}
          />
        </View>
        <LinearGradient
          colors={['#fda13d', '#ff3d4e']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.button}>
          <TouchableOpacity onPress={() => navigation.navigate('Sepetim')}>
            <Text style={styles.buttonText}>Sepete Ekle</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  productImage: {
    height: 250,
    width: '100%',
    // margin: 10,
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
  kargoIcon: {
    width: 70,
    height: 70,
    flex: 1,
  },
  question_Icon: {
    width: 20,
    height: 20,
    tintColor: '#4d4d4d',
    marginHorizontal: 5,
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
    color: '#4d4d4d',
    fontWeight: '700',
    width: 60,
  },
  size_text_container: {
    width:90,
     paddingHorizontal:10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal_container: {
    paddingHorizontal: 5,
    marginVertical: 20,
    borderBottomWidth: 2,
    borderTopWidth: 2,
    paddingVertical: 10,
    borderBottomColor: 'lightgrey',
    borderTopColor: 'lightgrey',
  },
  modal_container1: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginVertical: 20,
    borderWidth: 2,
    paddingVertical: 10,
    borderColor: 'lightgrey',
    borderRadius: 5,
  },
  modal_row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 10,
  },
  modal_row1: {
    margin: 5,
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
  pay_container: {
    flexDirection: 'row',
    backgroundColor: '#e6e6e6',
    // backgroundColor:"lightgrey",
    alignItems: 'center',
    justifyContent: 'center',

    marginBottom: 1,
  },
  pay_container3: {
    flexDirection: 'row',
    backgroundColor: '#e6e6e6',
    // backgroundColor:"lightgrey",
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 1,
  },
  pay_container2: {
    flexDirection: 'row',
    // backgroundColor:"#e6e6e6",
    backgroundColor: 'lightgrey',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 1,
  },
  pay_text1: {
    flex: 1,
    color: '#4d4d4d',
    fontWeight: '700',
    paddingVertical: 10,
    textAlign: 'center',
  },
  pay_text3: {
    flex: 1,
    color: '#4d4d4d',
    paddingVertical: 10,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: 'white',
  },
  pay_text2: {
    flex: 1,
    color: '#4d4d4d',
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'white',
    textAlign: 'center',
  },
  question_buton_container: {
    padding: 5,
    flexDirection: 'row',
    paddingBottom: 15,
  },
  border: {
    borderWidth: 1,
    borderColor: '#ff6000',
    borderRadius: 5,
    flexDirection: 'row',
    padding: 5,
  },
  product_question_buton: {
    color: '#ff6000',
    fontWeight: '500',
    marginHorizontal: 2,
  },
  product_question_text: {
    marginLeft: 10,
    width: '40%',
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
  bottomView: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    borderTopWidth: 3,
    borderBottomWidth: 3,
    borderBottomColor: '#ccc',
    borderTopColor: '#ccc',
  },
  button: {
    backgroundColor: 'orange',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    //  flex:1,
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  priceText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4d4d4d',
  },
  size_button: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 90,
    height: 40,
    borderWidth: 1,
    borderColor: '#e6e6e6',
    marginHorizontal: 2,
    borderRadius: 5,
     shadowColor: 'lightgrey',
    shadowOffset: {
      width: 0,
      height: 0,
    },
     shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 2,
  },
  active_size_button: {
    borderColor: 'orange',
    borderWidth: 2,
  },
  size_text: {
    fontSize: 16,
    color: '#3d3d3d',
  },
  active_size_text: {
    color: 'orange',
  },
  size_t:{
    width:100,
    paddingLeft:10,
    color:'#3d3d3d',
    fontWeight:"700"
  }
});

export default ProductDetail;
