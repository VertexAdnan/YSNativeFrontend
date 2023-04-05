import React, {useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Modal,
  Linking
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Recommended from '../../component/category/Recommended';

const Seller = ({navigation}) => {
  
    const handleLinkPress = () => {
      Linking.openURL('https://www.google.com');
    };
  const [modalVisible, setModalVisible] = useState(false);

  const [isFollowing, setIsFollowing] = useState(false);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };
  
  return (
    <SafeAreaView style={{backgroundColor: 'white'}}>
      <View
        style={{
          flexDirection: 'row',
          padding: 5,
          borderBottomWidth: 1,
          borderBottomColor: 'lightgrey',
        }}>
        <View
          style={{
            borderRadius: 40,
            justifyContent: 'center',
            alignItems: 'center',
            width: 82,
            height: 82,
            borderWidth: 1,
            borderColor: '#e6e6e6',
          }}>
          <Image
            source={require('../../assets/icons/ExtraYapiSepeti.png')}
            resizeMode="contain"
            style={{width: 80, height: 80}}
          />
        </View>
        <View style={{margin: 5, flex: 3}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{}}>
              <View style={{flexDirection: 'row'}}>
                <Text
                  style={{fontWeight: '700', fontSize: 16, width: 90}}
                  numberOfLines={2}
                  ellipsizeMode="tail">
                  Alan Şanslı
                </Text>
                <Text style={{color: 'green', fontSize: 12, marginTop: 5}}>
                  9.4
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => {
                  setModalVisible(true);
                }}>
                <Text style={{color: '#ff6000', fontSize: 12}}>
                  Satıcı Bilgileri
                </Text>
              </TouchableOpacity>
            </View>
            {/* ///////////////////////modal start //////////////////////////////////             */}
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
                <View style={{backgroundColor: '#fff', borderRadius: 5}}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: 'bold',
                      backgroundColor: 'lightgrey',
                      textAlign: 'center',
                      borderTopRightRadius: 5,
                      borderTopLeftRadius: 5,
                      paddingVertical: 5,
                    }}>
                    Satıcı Bilgileri
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      margin: 5,
                      justifyContent: 'center',
                      paddingBottom: 10,
                    }}>
                    <View
                      style={{
                        borderRadius: 35,
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: 74,
                        height: 74,
                        borderWidth: 1,
                        borderColor: '#e6e6e6',
                      }}>
                      <Image
                        source={require('../../assets/icons/ExtraYapiSepeti.png')}
                        resizeMode="contain"
                        style={{width: 70, height: 70}}
                      />
                    </View>
                    {/* buradan row yapısın ikini alanı başlıyor */}
                    <View>
                      <Text
                        style={{
                          fontWeight: '700',
                          fontSize: 16,
                          width: 150,
                          marginLeft: 10,
                          marginVertical: 5,
                        }}
                        numberOfLines={2}
                        ellipsizeMode="tail">
                        Alan Şanslı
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
                        <Text style={{color: 'green'}}>9.4</Text>
                      </View>
                      <View style={{flexDirection: 'row', marginLeft: 10}}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginRight: 15,
                          }}>
                          <Image
                            source={require('../../assets/icons/Yorumlarim.png')}
                            style={{
                              resizeMode: 'contain',
                              tintColor: '#4abef7',
                              width: 18,
                              height: 18,
                            }}
                          />
                          <Text
                            style={{
                              fontSize: 12,
                              fontWeight: '700',
                              marginLeft: 2,
                            }}>
                            92
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}>
                          <Image
                            source={require('../../assets/icons/heart-like3.png')}
                            style={{
                              resizeMode: 'contain',
                              tintColor: 'grey',
                              width: 18,
                              height: 18,
                            }}
                          />
                          <Text
                            style={{
                              fontSize: 12,
                              fontWeight: '700',
                              marginLeft: 2,
                            }}>
                            92
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={{margin: 10}}>
                      <Image
                        source={require('../../assets/icons/BasarılıSatıcı.png')}
                        resizeMode="contain"
                        style={{width: 50, height: 50}}
                      />
                    </View>
                  </View>
                  <View style={{height: 150}}>
                    <View style={{flexDirection: 'row'}}>
                      <Text
                        style={{
                          color: 'grey',
                          fontWeight: '700',
                          width: 120,
                          marginLeft: 10,
                        }}>
                        Ticaret Ünvanı{' '}
                      </Text>
                      <Text style={{marginHorizontal: 2}}>:</Text>
                      <Text style={{fontWeight: '400', flex: 1}}>
                        Yapı Sepeti E-Ticaret Bil.Hiz.A.Ş.
                      </Text>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                      <Text
                        style={{
                          color: 'grey',
                          fontWeight: '700',
                          width: 120,
                          marginLeft: 10,
                        }}>
                        Mersis No{' '}
                      </Text>
                      <Text style={{marginHorizontal: 2}}>:</Text>
                      <Text style={{fontWeight: '400', flex: 1}}>
                        254500001245448
                      </Text>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                      <Text
                        style={{
                          color: 'grey',
                          fontWeight: '700',
                          width: 120,
                          marginLeft: 10,
                        }}>
                        Kep Adresi
                      </Text>
                      <Text style={{marginHorizontal: 2}}>:</Text>
                      <TouchableOpacity onPress={handleLinkPress}>
                      <Text style={{fontWeight: '400', flex: 1,color:"blue"}}>
                        satici@kurum.hs.03.kep.tr
                      </Text>
                      </TouchableOpacity>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                      <Text
                        style={{
                          color: 'grey',
                          fontWeight: '700',
                          width: 120,
                          marginLeft: 10,
                        }}>
                        Şehir
                      </Text>
                      <Text style={{marginHorizontal: 2}}>:</Text>
                      <Text style={{fontWeight: '400', flex: 1}}>İstanbul</Text>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                      <Text
                        style={{
                          color: 'grey',
                          fontWeight: '700',
                          width: 120,
                          marginLeft: 10,
                        }}>
                        İletişim Adresi
                      </Text>
                      <Text style={{marginHorizontal: 2}}>:</Text>
                      <Text style={{fontWeight: '400', flex: 1}}>
                        Satıcının adres bilgileri gizlilik ilkesi gereğince
                        gizli tutulmuştur.
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginVertical: 15,
                    }}>
                    <LinearGradient
                      colors={['#fda13d', '#ff3d4e']}
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 0}}
                      style={{
                        paddingHorizontal: 5,
                        borderRadius: 5,
                        marginRight: 10,
                      }}>
                      <TouchableOpacity onPress={() => setModalVisible(false)}>
                        <Text
                          style={{
                            paddingVertical: 5,
                            paddingHorizontal: 25,
                            color: 'white',
                            borderRadius: 5,
                            margin: 5,
                          }}>
                          Kapat
                        </Text>
                      </TouchableOpacity>
                    </LinearGradient>
                  </View>
                </View>
              </View>
            </Modal>
            {/* ///////////////modal end ///////////////////////////////////////////////////////////////////////// */}
            <View style={{}}>
              <Image
                source={require('../../assets/icons/BasarılıSatıcı.png')}
                resizeMode="contain"
                style={{width: 40, height: 40}}
              />
            </View>

            <View
              style={{
                flexDirection: 'row',
                backgroundColor: '#ff6000',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 5,
                paddingRight: 15,
                paddingLeft: 5,
                alignItems: 'center',
                // marginVertical: 5,
                maxHeight: 30,
              }}>
              <TouchableOpacity
                style={{flexDirection: 'row'}}
                onPress={handleFollow}>
                {isFollowing ? null : (
                  <Image
                    source={require('../../assets/icons/heart-like.png')}
                    style={{
                      resizeMode: 'contain',
                      tintColor: 'white',
                      width: 13,
                      height: 13,
                      margin: 5,
                    }}
                  />
                )}
                <Text style={{color: 'white', fontWeight: '500'}}>
                  {isFollowing ? 'Takibi Bırak' : 'Takip Et'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Image
                source={require('../../assets/icons/Yorumlarim.png')}
                style={{
                  resizeMode: 'contain',
                  tintColor: '#4abef7',
                  width: 18,
                  height: 18,
                }}
              />
              <Text style={{fontSize: 12, fontWeight: '700', marginLeft: 2}}>
                92
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Image
                source={require('../../assets/icons/heart-like3.png')}
                style={{
                  resizeMode: 'contain',
                  tintColor: 'grey',
                  width: 18,
                  height: 18,
                }}
              />
              <Text style={{fontSize: 12, fontWeight: '700', marginLeft: 2}}>
                92
              </Text>
            </View>
            <View style={{flexDirection: 'row'}}>
              <Text style={{fontSize: 12, fontWeight: '700'}}>10.920</Text>
              <Text style={{fontSize: 12, marginLeft: 2}}>
                Ürün Listeleniyor
              </Text>
            </View>
            <TouchableOpacity>
              <Image
                source={require('../../assets/icons/share-paylas.png')}
                style={{width: 30, height: 30, resizeMode: 'contain'}}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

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
          placeholder="Satıcının ürünlerinde ara"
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
        <View style={styles.productBody}>
          <TouchableOpacity onPress={() =>
              navigation.navigate('Category', {
                screen: 'Urun Detayı',
                params: {
                  id: 1,
                },
              })
            }
            style={styles.productcard}>
              <Recommended/>

          </TouchableOpacity>
          <TouchableOpacity onPress={() =>
              navigation.navigate('Category', {
                screen: 'Urun Detayı',
                params: {
                  id: 1,
                },
              })
            }
            style={styles.productcard}>
              <Recommended/>

          </TouchableOpacity>
          <TouchableOpacity onPress={() =>
              navigation.navigate('Category', {
                screen: 'Urun Detayı',
                params: {
                  id: 1,
                },
              })
            }
            style={styles.productcard}>
              <Recommended/>

          </TouchableOpacity>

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

          <Recommended/>
          <Recommended/>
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
    borderRadius: 10,
    // height: '20%',
    paddingHorizontal: 10,
    paddingVertical: 5,
    // borderWidth: 1,
    borderColor: 'lightgrey',
    marginHorizontal: 10,
    marginVertical: 5,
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
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1,
    flex: 1,
    borderRightColor: 'lightgrey',
  },
  icongroup2: {
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  icontext: {
    color: '#5b5b5b',
    fontSize: 16,
    fontWeight: '600',
  },
  filterMenu: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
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
    color: 'darkgrey',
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

export default Seller;
