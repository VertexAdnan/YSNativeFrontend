/* eslint-disable react-native/no-inline-styles */
import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';

const data = [
  {label: '+90(532)', value: '1'},
  {label: '+90(530)', value: '2'},
  {label: '+90(505)', value: '3'},
  {label: '+90(506)', value: '4'},
  {label: '+90(545)', value: '5'},
];

const LoginScreen = ({navigation}) => {
  const [control, setControl] = useState(false);
  const [value, setValue] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('../../assets/icons/home/yapisepetilogo.png')}
          resizeMode="contain"
          style={{
            width: 150,
            height: 70,
          }}
        />
        <View
          style={{
            borderWidth: 1,
            borderRadius: 50,
            padding: 5,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: -8,
          }}>
          <Image
            source={require('../../assets/icons/home/account.png')}
            resizeMode="contain"
            style={{
              width: 25,
              height: 25,
            }}
          />
        </View>
      </View>
      <ScrollView>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={!control ? styles.buttonone : styles.buttonsecond}
            onPress={() => setControl(!control)}>
            <Text style={styles.buttontextone}>Giriş</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={control ? styles.buttonone : styles.buttonsecond}
            onPress={() => setControl(!control)}>
            <Text style={styles.buttontextone}>Üye Ol</Text>
          </TouchableOpacity>
        </View>
        {!control && (
          <View>
            <Text
              style={{
                fontSize: 16,
                color: '#5b5b5b',
                marginTop: 30,
                marginBottom: 10,
                alignSelf: 'center',
                fontWeight: 'bold',
              }}>
              Müşteri Paneli Giriş
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputext}>Kullanıcı Adı</Text>
              <TextInput
                style={styles.input}
                placeholder="email veya telefon ile giriş yap"
                autoCapitalize="characters"
                placeholderTextColor={'grey'}
                numberOfLines={1}
              />
              <Text style={styles.inputext}>Şifre</Text>
              <TextInput
                style={styles.input}
                placeholder="En az 6 haneli"
                autoCapitalize="characters"
                placeholderTextColor={'grey'}
                numberOfLines={1}
              />
              <TouchableOpacity>
                <Text style={styles.forgotpassword}>Şifremi Unuttum</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.login}
              onPress={() =>
                navigation.navigate('Home', {
                  screen: 'Account',
                })
              }>
              <Text style={styles.buttontext}>Giriş</Text>
            </TouchableOpacity>
            <View style={styles.sosyalGroup}>
              <TouchableOpacity style={styles.sosyallogin}>
                <Image
                  source={require('../../assets/icons/sosyal/google.png')}
                  resizeMode="contain"
                  style={{
                    width: 25,
                    height: 25,
                    marginRight: 5,
                  }}
                />
                <Text style={styles.sosyaltext}>Google ile giriş yap</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.sosyallogin}>
                <Image
                  source={require('../../assets/icons/sosyal/apple.png')}
                  resizeMode="contain"
                  style={{
                    width: 25,
                    height: 25,
                    marginRight: 5,
                  }}
                />
                <Text style={styles.sosyaltext}>Apple ile giriş yap</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.infoGroup}>
              <Text style={styles.infotext}>Yapı Sepeti Uygulaması ile;</Text>
            </View>
            <View style={styles.infogroup2}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  marginBottom: 5,
                }}>
                <Image
                  source={require('../../assets/icons/nokta.webp')}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>Hızlı Alışveriş</Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  marginBottom: 5,
                }}>
                <Image
                  source={require('../../assets/icons/nokta.webp')}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>Kolay Ödeme</Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  marginBottom: 5,
                }}>
                <Image
                  source={require('../../assets/icons/nokta.webp')}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>
                  Farklı Teslimat Adresi Ekleme
                </Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  marginBottom: 5,
                }}>
                <Image
                  source={require('../../assets/icons/nokta.webp')}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>Farklı Fatura Adresi Ekleme</Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  marginBottom: 5,
                }}>
                <Image
                  source={require('../../assets/icons/nokta.webp')}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>
                  Tüm Gelişmelerden Haberdar Olun
                </Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  marginBottom: 5,
                }}>
                <Image
                  source={require('../../assets/icons/nokta.webp')}
                  resizeMode="contain"
                  style={styles.nokta}
                />
                <Text style={styles.aciklama}>Bildirimler Anında Cebinde</Text>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 20,
              }}>
              <Image
                source={require('../../assets/icons/safe.png')}
                resizeMode="contain"
                style={{
                  tintColor: '#2fac66',
                  width: 25,
                  height: 25,
                  marginRight: 5,
                }}
              />
              <Text
                style={{
                  color: '#2fac66',
                  fontSize: 16,
                }}>
                Güvenli Alışveriş
              </Text>
            </View>
          </View>
        )}
        {control && (
          <View style={{marginTop: 20}}>
            <View style={styles.secondinputGroup}>
              <Text style={styles.inputext}>e-mail</Text>
              <TextInput
                style={styles.input}
                placeholder="e-mail,telefon no veya mağaza adı"
                autoCapitalize="characters"
                placeholderTextColor={'grey'}
                numberOfLines={1}
              />
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 10,
                  marginBottom: 20,
                }}>
                <Dropdown
                  style={styles.dropdown}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  data={data}
                  search
                  // maxHeight={200}
                  labelField="label"
                  valueField="value"
                  placeholder="Select"
                  searchPlaceholder="Search..."
                  value={value}
                  onChange={item => {
                    setValue(item.value);
                  }}
                />
                <TextInput
                  style={styles.dropinput}
                  placeholder="Gsm ( Başında '0' olmadan )"
                  autoCapitalize="characters"
                  placeholderTextColor={'grey'}
                  numberOfLines={1}
                />
              </View>
              <Text style={styles.inputext}>Şifre</Text>
              <View style={styles.boxtwo}>
                <TextInput
                  style={styles.inputtwo}
                  placeholder="En az 6 haneli"
                  autoCapitalize="characters"
                  placeholderTextColor={'grey'}
                  numberOfLines={1}
                />
                <Image
                  source={require('../../assets/icons/eye.png')}
                  resizeMode="contain"
                  style={{
                    width: 30,
                    height: 30,
                  }}
                />
              </View>

              <Text style={styles.inputext}>Şifre Tekrar</Text>
              <View style={styles.boxtwo}>
                <TextInput
                  style={styles.inputtwo}
                  placeholder="En az 6 haneli"
                  autoCapitalize="characters"
                  placeholderTextColor={'grey'}
                  numberOfLines={1}
                />
                <Image
                  source={require('../../assets/icons/eye.png')}
                  resizeMode="contain"
                  style={{
                    width: 30,
                    height: 30,
                  }}
                />
              </View>
            </View>
            <View style={styles.altinfo}>
              <Text style={styles.altinfotext}>
                Kişisel verileriniz{' '}
                <Text style={{fontWeight: 'bold'}}>Aydınlatma Metni</Text>{' '}
                kapsamında işlenmektedir.
              </Text>
              <Text style={styles.altinfotext}>
                “Üye ol” veya “Sosyal Hesap” butonlarından birine basarak
              </Text>
              <Text style={styles.altinfotext}>
                <Text style={{fontWeight: 'bold'}}>Üyelik Sözleşmesi</Text>’ni,
                <Text style={{fontWeight: 'bold'}}>Rıza Metni</Text>’ni,{' '}
                <Text style={{fontWeight: 'bold'}}>Çerez Politikası</Text>’nı
                okuduğunuzu ve kabul ettiğinizi onaylıyorsunuz.
              </Text>
            </View>
            <TouchableOpacity style={styles.login}>
              <Text style={styles.buttontext}>Kaydol</Text>
            </TouchableOpacity>
            <Text
              style={{
                marginTop: 20,
                alignSelf: 'center',
                color: '#5b5b5b',
                fontWeight: 'bold',
                fontSize: 18,
              }}>
              veya
            </Text>
            <View style={styles.sosyalGrouptwo}>
              <TouchableOpacity style={styles.sosyallogin}>
                <Image
                  source={require('../../assets/icons/sosyal/google.png')}
                  resizeMode="contain"
                  style={{
                    width: 25,
                    height: 25,
                    marginRight: 5,
                  }}
                />
                <Text style={styles.sosyaltext}>Google ile giriş yap</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.sosyallogin}>
                <Image
                  source={require('../../assets/icons/sosyal/apple.png')}
                  resizeMode="contain"
                  style={{
                    width: 25,
                    height: 25,
                    marginRight: 5,
                  }}
                />
                <Text style={styles.sosyaltext}>Apple ile giriş yap</Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 30,
              }}>
              <Image
                source={require('../../assets/icons/safe.png')}
                resizeMode="contain"
                style={{
                  tintColor: '#2fac66',
                  width: 25,
                  height: 25,
                  marginRight: 5,
                }}
              />
              <Text
                style={{
                  color: '#2fac66',
                  fontSize: 16,
                }}>
                Güvenli Alışveriş
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    width: '90%',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: 15,
    height: 50,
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
    backgroundColor: '#fff',
    height: 40,
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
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
    color: '#252525',
  },
  inputGroup: {
    width: '90%',
    height: 240,

    borderRadius: 10,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: 'lightgrey',
    padding: 15,
  },
  secondinputGroup: {
    height: 400,
    width: '90%',
    borderRadius: 10,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: 'lightgrey',
    padding: 15,
  },
  input: {
    borderWidth: 1,
    fontSize: 16,
    padding: 15,
    borderRadius: 10,
    borderColor: 'lightgrey',
    marginBottom: 10,
  },
  inputext: {
    fontSize: 16,
    color: '#252525',
    marginBottom: 10,
    fontWeight: 'bold',
  },
  forgotpassword: {
    alignSelf: 'flex-end',
    color: '#ff6000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  login: {
    marginTop: 20,
    alignSelf: 'center',
    backgroundColor: '#ff6000',
    padding: 15,
    alignItems: 'center',
    width: 180,
    borderRadius: 10,
  },
  buttontext: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  sosyalGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 40,
    width: '100%',
  },
  sosyallogin: {
    alignSelf: 'center',
    backgroundColor: '#e6e6e6',
    padding: 15,
    alignItems: 'center',
    width: 180,
    borderRadius: 10,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  sosyaltext: {
    fontSize: 16,
  },
  infoGroup: {
    alignSelf: 'center',
    width: '95%',
    backgroundColor: '#ffefd5',
    height: 50,
    marginTop: 20,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infotext: {
    fontSize: 18,
    color: '#ff6000',
    fontWeight: 'bold',
  },
  infogroup2: {
    marginBottom: 20,
    marginLeft: 20,
    marginTop: 20,
  },
  aciklama: {
    fontSize: 18,
    color: '#5b5b5b',
  },
  nokta: {
    width: 8,
    height: 8,
    marginRight: 10,
  },
  boxtwo: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    padding: 15,
    borderRadius: 10,
    borderColor: 'lightgrey',
    marginBottom: 15,
  },
  inputtwo: {
    width: '90%',
    fontSize: 16,
    height: '100%',
  },
  item: {
    padding: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textItem: {
    flex: 1,
    fontSize: 16,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },

  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  dropdown: {
    height: 45,
    width: '40%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 2,
    marginRight: 5,
  },
  dropinput: {
    borderWidth: 1,
    fontSize: 12,
    padding: 15,
    borderRadius: 10,
    borderColor: 'lightgrey',
    width: '60%',
  },
  altinfo: {
    width: '90%',
    alignItems: 'flex-start',

    marginLeft: 20,
    marginTop: 20,
  },
  altinfotext: {
    color: '#5b5b5b',
    fontSize: 14,
    marginBottom: 5,
  },
  sosyalGrouptwo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 10,
    width: '100%',
    padding: 10,
  },
});

export default LoginScreen;
