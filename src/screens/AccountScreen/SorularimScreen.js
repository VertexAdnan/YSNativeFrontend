import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Pressable,
  Modal,
  ImageBackground,
  TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const SorularimScreen = () => {
  const [filter, setFilter] = useState(1);
  const [control, setControl] = useState(false);
  const [modal, setModal] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#fda13d', '#ff3d4e']}
        style={styles.gradient}
        start={{x: 0, y: 0.5}}
        end={{x: 1, y: 0.5}}>
        <Text style={{color: '#fff', fontSize: 18, fontWeight: '700'}}>
          Sorularım
        </Text>
      </LinearGradient>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={!control ? styles.buttonone : styles.buttonsecond}
          onPress={() => setControl(!control)}>
          <Text
            style={!control ? styles.buttontextone : styles.buttontextsecond}>
            Ürün Sorularım
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={control ? styles.buttonone : styles.buttonsecond}
          onPress={() => setControl(!control)}>
          <Text
            style={control ? styles.buttontextone : styles.buttontextsecond}>
            Satıcı Sorularım
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.butongroup}>
        <Text style={styles.btntext}>Hızlı Filitre</Text>
        <ScrollView
          pagingEnabled={false}
          horizontal
          showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            onPress={() => setFilter(1)}
            style={styles.hızlıfiltre}>
            <Text style={{color: filter === 1 ? '#ff6000' : '#252525'}}>
              Cevaplanan
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter(2)}
            style={styles.hızlıfiltre}>
            <Text style={{color: filter === 2 ? '#ff6000' : '#252525'}}>
              Bekleyen
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter(3)}
            style={styles.hızlıfiltre}>
            <Text style={{color: filter === 3 ? '#ff6000' : '#252525'}}>
              Tümü
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <ScrollView style={styles.body}>
        <View style={styles.cardContainer}>
          <Pressable onPress={() => setModal(true)} style={styles.card}>
            <Image
              source={require('../../assets/image/home/superfiyat1.jpeg')}
              resizeMode="stretch"
              style={{
                width: 65,
                height: 65,
                borderRadius: 10,
                marginRight: 2,
              }}
            />
            <View style={{width: '65%', marginLeft: 5}}>
              <Text>
                Hikoki WH18DD 18V/5Ah. 140Nm Kömürsüz Şarjlı Darbeli Torklu
                Vidalama
              </Text>
            </View>
            <Image
              source={require('../../assets/icons/red.png')}
              resizeMode="stretch"
              style={{
                width: 15,
                height: 15,
              }}
            />
            <Image
              source={require('../../assets/icons/rightarrow.png')}
              resizeMode="stretch"
              style={{
                width: 40,
                height: 40,
              }}
            />
          </Pressable>
          <View style={styles.flex}>
            <Text style={{alignSelf: 'flex-end'}}>24/02/2023</Text>
            <Image
              source={require('../../assets/icons/tick.png')}
              resizeMode="stretch"
              style={{
                width: 20,
                height: 20,
                tintColor: 'grey',
                marginLeft: 20,
              }}
            />
          </View>
        </View>
        <View style={styles.cardContainer}>
          <Pressable style={styles.card}>
            <Image
              source={require('../../assets/icons/alansanslı.png')}
              resizeMode="stretch"
              style={{
                width: 65,
                height: 65,
                borderRadius: 10,
                marginRight: 2,
              }}
            />
            <View style={{width: '65%', marginLeft: 5}}>
              <Text
                style={{color: '#424242', fontWeight: 'bold', fontSize: 16}}>
                Alan Şanslı
              </Text>
              <Text>
                Merhaba Siparişim ile ilgili bilgi almak istiyorum.Siparişim Ne
                zaman........
              </Text>
            </View>
            <Image
              source={require('../../assets/icons/red.png')}
              resizeMode="stretch"
              style={{
                width: 15,
                height: 15,
              }}
            />
            <Image
              source={require('../../assets/icons/rightarrow.png')}
              resizeMode="stretch"
              style={{
                width: 40,
                height: 40,
              }}
            />
          </Pressable>
          <View style={styles.flex}>
            <Text style={{alignSelf: 'flex-end'}}>24/02/2023</Text>
            <Image
              source={require('../../assets/icons/tick.png')}
              resizeMode="stretch"
              style={{
                width: 20,
                height: 20,
                tintColor: 'grey',
                marginLeft: 20,
              }}
            />
          </View>
        </View>
        <View style={styles.cardContainerfinish}>
          <Pressable style={styles.card}>
            <Image
              source={require('../../assets/icons/alansanslı.png')}
              resizeMode="stretch"
              style={{
                width: 65,
                height: 65,
                borderRadius: 10,
                marginRight: 2,
              }}
            />
            <View style={{width: '65%', marginLeft: 5}}>
              <Text
                style={{color: '#424242', fontWeight: 'bold', fontSize: 16}}>
                Alan Şanslı
              </Text>
              <Text>
                Merhaba Siparişim ile ilgili bilgi almak istiyorum.Siparişim Ne
                zaman........
              </Text>
            </View>

            <Image
              source={require('../../assets/icons/rightarrow.png')}
              resizeMode="stretch"
              style={{
                width: 40,
                height: 40,
              }}
            />
          </Pressable>
          <View style={styles.flex}>
            <Text style={{alignSelf: 'flex-end'}}>24/02/2023</Text>
            <Image
              source={require('../../assets/icons/tick.png')}
              resizeMode="stretch"
              style={{
                width: 20,
                height: 20,
                tintColor: '#006a80',
                marginLeft: 20,
              }}
            />
          </View>
        </View>
        <View style={styles.cardContainerfinish}>
          <Pressable style={styles.card}>
            <Image
              source={require('../../assets/icons/alansanslı.png')}
              resizeMode="stretch"
              style={{
                width: 65,
                height: 65,
                borderRadius: 10,
                marginRight: 2,
              }}
            />
            <View style={{width: '65%', marginLeft: 5}}>
              <Text
                style={{color: '#424242', fontWeight: 'bold', fontSize: 16}}>
                Alan Şanslı
              </Text>
              <Text>
                Merhaba Siparişim ile ilgili bilgi almak istiyorum.Siparişim Ne
                zaman........
              </Text>
            </View>

            <Image
              source={require('../../assets/icons/rightarrow.png')}
              resizeMode="stretch"
              style={{
                width: 40,
                height: 40,
              }}
            />
          </Pressable>
          <View style={styles.flex}>
            <Text style={{alignSelf: 'flex-end'}}>24/02/2023</Text>
            <Image
              source={require('../../assets/icons/tick.png')}
              resizeMode="stretch"
              style={{
                width: 20,
                height: 20,
                tintColor: '#006a80',
                marginLeft: 20,
              }}
            />
          </View>
        </View>
      </ScrollView>

      {/* Konuşma sayfası*/}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modal}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
          setModal(!modal);
        }}>
        <SafeAreaView style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.header}>
              <View style={styles.modalcardContainer}>
                <View style={styles.modalcard}>
                  <Image
                    source={require('../../assets/image/home/superfiyat1.jpeg')}
                    resizeMode="stretch"
                    style={{
                      width: 65,
                      height: 65,
                      borderRadius: 10,
                      marginRight: 2,
                    }}
                  />
                  <View style={{width: '75%', marginLeft: 5}}>
                    <Text
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 16}}>
                      Hikoki WH18DD 18V/5Ah. 140Nm Kömürsüz Şarjlı Darbeli
                      Torklu Vidalama
                    </Text>
                    <Text
                      style={{
                        color: '#fff',
                        marginTop: 5,
                        fontWeight: 'bold',
                        fontSize: 18,
                      }}>
                      395,00 ₺
                    </Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.star,
                    {
                      alignSelf: 'flex-end',
                      alignItems: 'center',
                    },
                  ]}>
                  <Text
                    style={{
                      color: '#fff',
                      marginTop: 5,
                      fontWeight: 'bold',
                      fontSize: 18,
                      marginRight: 5,
                    }}>
                    4,5
                  </Text>
                  <Image
                    source={require('../../assets/icons/star.png')}
                    resizeMode="stretch"
                    style={[styles.starIcon, {tintColor: '#FFD700'}]}
                  />
                  <Image
                    source={require('../../assets/icons/star.png')}
                    resizeMode="stretch"
                    style={[styles.starIcon, {tintColor: '#FFD700'}]}
                  />
                  <Image
                    source={require('../../assets/icons/star.png')}
                    resizeMode="stretch"
                    style={[styles.starIcon, {tintColor: '#FFD700'}]}
                  />
                  <Image
                    source={require('../../assets/icons/star.png')}
                    resizeMode="stretch"
                    style={[styles.starIcon, {tintColor: '#FFD700'}]}
                  />
                  <Image
                    source={require('../../assets/icons/star.png')}
                    resizeMode="stretch"
                    style={[styles.starIcon, {tintColor: '#fff'}]}
                  />
                </View>
              </View>
            </View>
            <ImageBackground
              source={require('../../assets/image/konusma.jpeg')}
              resizeMode="cover"
              style={styles.image}>
              <Text
                style={{
                  color: '#fff',
                  marginTop: 5,
                  fontWeight: 'bold',
                  fontSize: 16,
                  marginRight: 5,
                  marginBottom: 10,
                }}>
                Mesajlaşma kuralları hakkında{' '}
                <Text style={{color: '#FFD700'}}>aydınlatma metni</Text>
              </Text>
              <ScrollView style={styles.modalbody}>
                <View style={styles.rightmsj}>
                  <View style={styles.rightmsjcard}>
                    <Text style={{fontSize: 16, marginBottom: 10}}>
                      Merhaba,iletişim bilgilerinizi alabilirmiyim? Bu ürününden
                      kaç adet stoklarınızda var? ben 1000 adet almak istiyorum.
                    </Text>
                    <View style={styles.flexmsj}>
                      <Text style={{color: 'grey'}}>25 Ocak 2023 - 12:00</Text>
                      <Image
                        source={require('../../assets/icons/tick.png')}
                        resizeMode="stretch"
                        style={{
                          width: 20,
                          height: 20,
                          tintColor: '#006a80',
                          marginLeft: 20,
                        }}
                      />
                    </View>
                  </View>
                </View>
                <View style={styles.leftmsj}>
                  <View style={styles.rightmsjcard}>
                    <Text style={{fontSize: 16, marginBottom: 10}}>
                      Merhaba,iletişim bilgilerim 0532******* ulaşabilirsiniz
                    </Text>
                    <View style={styles.flexmsj}>
                      <Text style={{color: 'grey'}}>25 Ocak 2023 - 12:00</Text>
                      <Image
                        source={require('../../assets/icons/tick.png')}
                        resizeMode="stretch"
                        style={{
                          width: 20,
                          height: 20,
                          tintColor: '#006a80',
                          marginLeft: 20,
                        }}
                      />
                    </View>
                  </View>
                </View>
                <View style={styles.rightmsj}>
                  <View style={styles.rightmsjcard}>
                    <Text style={{fontSize: 16, marginBottom: 10}}>
                      Telefon numaranız çıkmadı,siz beni ararmısınız? 0532******
                    </Text>
                    <View style={styles.flexmsj}>
                      <Text style={{color: 'grey'}}>25 Ocak 2023 - 12:00</Text>
                      <Image
                        source={require('../../assets/icons/tick.png')}
                        resizeMode="stretch"
                        style={{
                          width: 20,
                          height: 20,
                          tintColor: '#006a80',
                          marginLeft: 20,
                        }}
                      />
                    </View>
                  </View>
                </View>
              </ScrollView>

              <View style={styles.inputgroup}>
                <TextInput
                  style={styles.input}
                  placeholder=""
                  autoCapitalize="characters"
                  numberOfLines={1}
                />
                <Image
                  source={require('../../assets/icons/send.png')}
                  resizeMode="stretch"
                  style={{
                    width: 65,
                    height: 65,
                    borderRadius: 10,
                    marginRight: 2,
                  }}
                />
              </View>
            </ImageBackground>
          </View>
        </SafeAreaView>
      </Modal>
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
    justifyContent: 'center',
    padding: 15,
  },
  butongroup: {
    margin: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    borderRadius: 5,
    elevation: 8,
  },
  btntext: {
    fontWeight: 'bold',
    width: '30%',
  },
  hızlıfiltre: {
    marginRight: 10,
  },
  buttonContainer: {
    height: 50,
    alignSelf: 'center',
    width: 300,
    backgroundColor: 'lightgrey',
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  buttonone: {
    backgroundColor: '#ff6000',
    height: 40,
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  buttonsecond: {
    height: 40,
    width: '45%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttontextone: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
  },
  buttontextsecond: {
    fontSize: 16,
    fontWeight: '500',
    color: '#252525',
  },
  body: {
    flex: 1,
    marginBottom: 10,
    padding: 10,
  },
  cardContainer: {
    backgroundColor: '#e8f8ff',

    borderRadius: 10,

    marginBottom: 10,
    padding: 10,
  },
  modalcardContainer: {
    backgroundColor: '#006a80',
    padding: 10,
  },
  cardContainerfinish: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: 'lightgrey',
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalcard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  centeredView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalView: {
    backgroundColor: '#fff',
    borderRadius: 20,
    width: '100%',
    marginBottom: 20,
    flex: 1,
  },
  star: {
    flexDirection: 'row',
    marginTop: -25,
  },
  starIcon: {
    width: 23,
    height: 23,
  },
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  inputgroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    width: '100%',
  },
  input: {
    borderWidth: 1,
    fontSize: 16,
    padding: 15,
    borderRadius: 10,
    borderColor: 'lightgrey',
    backgroundColor: '#fff',
    width: '80%',
  },
  rightmsj: {
    width: '80%',
    backgroundColor: '#e8f8ff',
    alignSelf: 'flex-end',
    borderRadius: 10,
    marginRight: 10,
    padding: 10,
    marginBottom: 20,
  },
  rightmsjcard: {
    padding: 5,
  },
  flexmsj: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftmsj: {
    width: '70%',
    backgroundColor: '#dcf8c6',
    alignSelf: 'flex-start',
    borderRadius: 10,
    marginRight: 10,
    padding: 10,
    marginBottom: 20,
  },
});

export default SorularimScreen;
