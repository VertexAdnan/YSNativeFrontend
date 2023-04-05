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
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Dropdown} from 'react-native-element-dropdown';
import CheckBox from '@react-native-community/checkbox';

const data = [
  {label: '+90(532)', value: '1'},
  {label: '+90(530)', value: '2'},
  {label: '+90(505)', value: '3'},
  {label: '+90(506)', value: '4'},
  {label: '+90(545)', value: '5'},
];
const gender = [
  {label: 'Erkek', value: '1'},
  {label: 'Kadın', value: '2'},
];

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

const AccountSetting = () => {
  const [page, setPage] = useState(1);
  const [value, setValue] = useState("");
  const [genderChoose, setGenderChooso] = useState(null);
  const [city, setCity] = useState(null);
  const [district, setDistrict] = useState(null);
  const [neighbord, setNeigbord] = useState(null);
  const [text, onChangeText] = React.useState('Açık Adres');
  const [isSelected, setSelection] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#fda13d', '#ff3d4e']}
        style={styles.gradient}
        start={{x: 0, y: 0.5}}
        end={{x: 1, y: 0.5}}>
        <Text style={{color: '#fff', fontSize: 18, fontWeight: '700'}}>
          Hesap Ayarlarım
        </Text>
      </LinearGradient>
      <View style={styles.butongroup}>
        <TouchableOpacity>
          <Text style={styles.btntext}>Hızlı Filitre</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setPage(1)}>
          <Text
            style={[
              styles.btntext,
              {color: page === 1 ? '#ff6000' : '#252525'},
            ]}>
            Üyelik Bilgilerim{' '}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setPage(2)}>
          <Text
            style={[
              styles.btntext,
              {color: page === 2 ? '#ff6000' : '#252525'},
            ]}>
            Kişisel Bilgilerim
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.body}>
        {page === 1 ? (
          <View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>e-mail</Text>
              <TextInput
                style={styles.input}
                placeholder="admin@yapisepeti.com.tr"
                autoCapitalize="characters"
                placeholderTextColor={'grey'}
                numberOfLines={1}
              />
              <View style={styles.updategroup}>
                <TouchableOpacity>
                  <Text style={styles.update}>Güncele</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                  <Text style={styles.update}>Kaydet</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>GSM</Text>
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
                  placeholder="000 00 00"
                  autoCapitalize="characters"
                  placeholderTextColor={'grey'}
                  numberOfLines={1}
                />
              </View>
              <View style={styles.updategroup}>
                <TouchableOpacity>
                  <Text style={styles.update}>Güncele</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                  <Text style={styles.update}>Kaydet</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.inputCard}>
              <Text style={styles.label}>Şifre</Text>
              <TextInput
                style={styles.input}
                placeholder=""
                autoCapitalize="characters"
                placeholderTextColor={'grey'}
                numberOfLines={1}
              />
              <Text style={styles.label}>Şifre Tekrarı</Text>
              <TextInput
                style={styles.input}
                placeholder=""
                autoCapitalize="characters"
                placeholderTextColor={'grey'}
                numberOfLines={1}
              />
              <View style={styles.updategroup}>
                <TouchableOpacity>
                  <Text style={styles.update}>Güncele</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                  <Text style={styles.update}>Kaydet</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ) : (
          <View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Adı Soyadı</Text>
              <TextInput
                style={styles.input}
                placeholder="Yapı Sepeti"
                autoCapitalize="characters"
                placeholderTextColor={'grey'}
                numberOfLines={1}
              />
            </View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>T.C. Kimlik No</Text>
              <TextInput
                style={styles.input}
                placeholder="Yapı Sepeti"
                autoCapitalize="characters"
                placeholderTextColor={'grey'}
                numberOfLines={1}
              />
            </View>
            <View style={styles.inputCard}>
              <Text style={styles.label}>Doğu Tarihi</Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 10,
                }}>
                <View style={styles.boxtwo}>
                  <Image
                    source={require('../../assets/icons/account/date.png')}
                    resizeMode="contain"
                    style={{
                      width: 30,
                      height: 30,
                      marginLeft: 10,
                    }}
                  />
                  <TextInput
                    style={styles.birtdate}
                    placeholder="GG/AA/YYYY"
                    autoCapitalize="characters"
                    placeholderTextColor={'grey'}
                    numberOfLines={1}
                  />
                </View>
                <Dropdown
                  style={styles.genderdropdown}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  data={gender}
                  search={false}
                  // maxHeight={200}
                  labelField="label"
                  valueField="value"
                  placeholder="Cinsiyet"
                  value={genderChoose}
                  onChange={item => {
                    setGenderChooso(item.value);
                  }}
                />
              </View>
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
                style={{padding: 10, height: 80, color: 'grey'}}
              />
            </View>

            <View style={styles.updategroup}>
              <TouchableOpacity>
                <Text style={styles.update}>Güncele</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text style={styles.update}>Kaydet</Text>
              </TouchableOpacity>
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
                Fatura ve Teslimat Adresi Olarak Kaydet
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
    fontSize: 12,
    fontWeight: 'bold',
  },
  body: {
    flex: 1,
    padding: 15,
  },
  inputCard: {},
  input: {
    borderWidth: 1,
    fontSize: 16,
    padding: 15,
    borderRadius: 10,
    borderColor: 'lightgrey',
    marginBottom: 10,
  },
  kapinput: {
    borderWidth: 1,
    fontSize: 12,
    padding: 15,
    borderRadius: 10,
    borderColor: 'lightgrey',
    width: '50%',
  },
  label: {
    marginBottom: 10,
    fontWeight: 'bold',
    fontSize: 14,
    marginLeft: 5,
  },
  updategroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  update: {
    fontSize: 16,
    color: '#ff6000',
    marginRight: 15,
    fontWeight: 'bold',
  },
  dropdown: {
    height: 45,
    width: '35%',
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
  birtdate: {
    fontSize: 12,
    padding: 15,
    borderRadius: 10,
    borderColor: 'lightgrey',
  },
  boxtwo: {
    backgroundColor: '#fff',
    width: '50%',
    borderRadius: 10,
    flexDirection: 'row',
    marginRight: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    alignItems: 'center',
  },
  textarea: {
    borderWidth: 1,
    fontSize: 16,
    padding: 15,
    borderRadius: 10,
    borderColor: 'lightgrey',
    marginBottom: 10,
    height: 150,
  },
  checkboxContainer: {
    flexDirection: 'row',
    marginBottom: 50,
    alignItems: 'center',
    marginTop: 10,
  },
  checkbox: {
    marginBottom: 10,
    width: 25,
    height: 25,
  },
});

export default AccountSetting;
