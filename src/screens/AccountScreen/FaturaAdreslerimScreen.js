import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Modal,
  Pressable,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Dropdown} from 'react-native-element-dropdown';
import CheckBox from '@react-native-community/checkbox';

const il = [
  {label: 'Adana', value: '1'},
  {label: 'Konya', value: '2'},
  {label: 'İstanbul', value: '3'},
];
const ilce = [
  {label: 'Seyhan', value: '1'},
  {label: 'Çukurova', value: '2'},
];
const mahalle = [
  {label: 'Huzurevleri', value: '1'},
  {label: 'Reşatbey', value: '2'},
];

const FaturaAdreslerimScreen = () => {
  const [page, setPage] = useState(false);
  const [text, onChangeText] = React.useState('Açık Adres');
  const [city, setCity] = useState(null);
  const [district, setDistrict] = useState(null);
  const [neighbord, setNeigbord] = useState(null);
  const [isSelected, setSelection] = useState(false);
  const [value, setValue] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#fda13d', '#ff3d4e']}
        style={styles.gradient}
        start={{x: 0, y: 0.5}}
        end={{x: 1, y: 0.5}}>
        {page === false ? (
          <Text style={{color: '#fff', fontSize: 18, fontWeight: '700'}}>
            Fatura Bilgilerim
          </Text>
        ) : (
          <Text style={{color: '#fff', fontSize: 18, fontWeight: '700'}}>
            Yeni Fatura Adresi Ekle
          </Text>
        )}
      </LinearGradient>
      {!page && (
        <>
          <View style={styles.butongroup}>
            <TouchableOpacity>
              <Text style={styles.btntext}>Hızlı İşlem</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderColor: '#ff6000',
                padding: 5,
                borderRadius: 5,
              }}
              onPress={() => setPage(true)}>
              <Text style={[styles.btntext, {color: '#ff6000'}]}>
                Yeni Fatura Adresi Ekle
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.body}>
            <View style={styles.card}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <Text style={styles.name}>Yapı Sepeti A.Ş.</Text>
                <TouchableOpacity>
                  <Image
                    source={require('../../assets/icons/note.png')}
                    resizeMode="center"
                    style={{
                      width: 30,
                      height: 30,
                      marginLeft: 10,
                    }}
                  />
                </TouchableOpacity>
              </View>
              <View style={{flexDirection: 'row', width: '100%'}}>
                <Text style={styles.lefttext}>Vergi Dairesi</Text>
                <Text style={styles.righttext}>: Selçuklu</Text>
              </View>
              <View style={{flexDirection: 'row', width: '100%'}}>
                <Text style={styles.lefttext}>Vergi No </Text>
                <Text style={styles.righttext}>: 2475137</Text>
              </View>
              <View style={{flexDirection: 'row', width: '100%'}}>
                <Text style={styles.lefttext}>Adres</Text>
                <Text style={styles.righttext}>
                  : Parsana Mahallesi Zümrütova Sokak No:1/2 Selçuklu/KONYA
                </Text>
              </View>
            </View>
            <View style={styles.card}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <Text style={styles.name}>Yapı Sepeti A.Ş.</Text>
                <TouchableOpacity>
                  <Image
                    source={require('../../assets/icons/note.png')}
                    resizeMode="center"
                    style={{
                      width: 30,
                      height: 30,
                      marginLeft: 10,
                    }}
                  />
                </TouchableOpacity>
              </View>
              <View style={{flexDirection: 'row', width: '100%'}}>
                <Text style={styles.lefttext}>Vergi Dairesi</Text>
                <Text style={styles.righttext}>: Selçuklu</Text>
              </View>
              <View style={{flexDirection: 'row', width: '100%'}}>
                <Text style={styles.lefttext}>Vergi No </Text>
                <Text style={styles.righttext}>: 2475137</Text>
              </View>
              <View style={{flexDirection: 'row', width: '100%'}}>
                <Text style={styles.lefttext}>Adres</Text>
                <Text style={styles.righttext}>
                  : Parsana Mahallesi Zümrütova Sokak No:1/2 Selçuklu/KONYA
                </Text>
              </View>
            </View>
          </ScrollView>
        </>
      )}
      {page && (
        <ScrollView style={styles.body}>
          <View style={styles.inputCard}>
            <Text style={styles.label}>Ünvan</Text>
            <TextInput
              style={styles.input}
              placeholder="Yapı Sepeti A.ş"
              autoCapitalize="characters"
              placeholderTextColor={'grey'}
              numberOfLines={1}
            />
          </View>
          <View style={styles.inputCard}>
            <Text style={styles.label}>Vergi Dairesi</Text>
            <TextInput
              style={styles.input}
              placeholder="Yapı Sepeti "
              autoCapitalize="characters"
              placeholderTextColor={'grey'}
              numberOfLines={1}
            />
          </View>
          <View style={styles.inputCard}>
            <Text style={styles.label}>Vergi Numrası</Text>
            <TextInput
              style={styles.input}
              placeholder="Yapı Sepeti "
              autoCapitalize="characters"
              placeholderTextColor={'grey'}
              numberOfLines={1}
            />
          </View>
          <View style={styles.inputCard}>
            <Text style={styles.label}>Adres</Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10,
              }}>
              <Dropdown
                style={styles.genderdropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                data={il}
                search={false}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="İl"
                value={city}
                onChange={item => {
                  setCity(item.value);
                }}
              />
              <Dropdown
                style={styles.genderdropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                data={ilce}
                search={false}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="İlçe"
                value={district}
                onChange={item => {
                  setDistrict(item.value);
                }}
              />
            </View>
          </View>
          <View style={styles.inputCard}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10,
              }}>
              <Dropdown
                style={styles.genderdropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                data={mahalle}
                search={false}
                // maxHeight={200}
                labelField="label"
                valueField="value"
                placeholder="Mahalle"
                value={neighbord}
                onChange={item => {
                  setNeigbord(item.value);
                }}
              />
              <TextInput
                style={styles.kapinput}
                placeholder="Kapı No"
                autoCapitalize="characters"
                placeholderTextColor={'grey'}
                numberOfLines={1}
              />
            </View>
          </View>

          <View
            style={{
              backgroundColor: value,
              borderColor: 'lightgrey',
              borderWidth: 1,
              borderRadius: 5,
              marginBottom: 10,
            }}>
            <TextInput
              editable
              multiline
              numberOfLines={4}
              maxLength={40}
              onChangeText={text => onChangeText(text)}
              value={text}
              style={{padding: 10, height: 100, color: 'grey'}}
            />
          </View>
          <View style={styles.checkboxContainer}>
            <CheckBox
              disabled={false}
              value={isSelected}
              onValueChange={newValue => setSelection(newValue)}
              style={styles.checkbox}
              boxType="square"
            />
            <Text style={styles.label}>
              Geçerli Fatura Adresi Olarak Kaydet
            </Text>
          </View>
          <LinearGradient
            colors={['#2fac66', '#009640']}
            style={styles.buttongradient}
            start={{x: 0, y: 0.5}}
            end={{x: 1, y: 0.5}}>
            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Text style={{fontSize: 16, color: '#fff', fontWeight: '600'}}>
                Kaydet
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </ScrollView>
      )}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Image
              source={require('../../assets/icons/okey.png')}
              resizeMode="center"
              style={{
                width: 50,
                height: 50,
                marginBottom: 20,
              }}
            />
            <Text style={styles.modalText}>
              Fatura Bilgileri Başarıyla Eklendi
            </Text>

            <LinearGradient
              colors={['#fda13d', '#ff3d4e']}
              style={styles.buttongradient}
              start={{x: 0, y: 0.5}}
              end={{x: 1, y: 0.5}}>
              <Pressable
                onPress={() =>
                  setModalVisible(!modalVisible) || setPage(false)
                }>
                <Text style={{color: '#fff', fontSize: 18, fontWeight: '700'}}>
                  Kapat
                </Text>
              </Pressable>
            </LinearGradient>
          </View>
        </View>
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
  buttongradient: {
    alignSelf: 'center',
    width: 100,
    alignItems: 'center',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
    padding: 10,
  },
  butongroup: {
    margin: 15,
    padding: 10,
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
  body: {
    flex: 1,
    padding: 15,
  },
  card: {
    width: '100%',
    height: 130,
    borderWidth: 1,
    padding: 10,
    borderColor: 'lightgrey',
    borderRadius: 5,
    // flexDirection: 'row',
    // alignItems: 'flex-start',
    // justifyContent: 'center',
    marginBottom: 5,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#252525',
  },
  adres: {
    lineHeight: 20,
    marginTop: 5,
    marginLeft: 5,
    color: '#424242',
  },
  input: {
    borderWidth: 1,
    fontSize: 16,
    padding: 15,
    borderRadius: 10,
    borderColor: 'lightgrey',
    marginBottom: 10,
  },
  label: {
    marginBottom: 10,
    fontWeight: 'bold',
    fontSize: 14,
    marginLeft: 5,
  },
  genderdropdown: {
    height: 45,
    width: '50%',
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
    margin: 5,
  },
  dropinput: {
    borderWidth: 1,
    fontSize: 12,
    padding: 15,
    borderRadius: 10,
    borderColor: 'lightgrey',
    width: '65%',
  },
  kapinput: {
    borderWidth: 1,
    fontSize: 12,
    padding: 15,
    borderRadius: 10,
    borderColor: 'lightgrey',
    width: '50%',
  },
  checkboxContainer: {
    flexDirection: 'row',

    alignItems: 'center',
    marginTop: 10,
  },
  checkbox: {
    marginBottom: 10,
    width: 20,
    height: 20,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: '700',
  },
  lefttext: {width: '30%', color: 'grey'},
  righttext: {width: '70%', color: 'grey'},
});

export default FaturaAdreslerimScreen;
