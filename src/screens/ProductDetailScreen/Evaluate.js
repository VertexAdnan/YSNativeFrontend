
import React, {useState,useEffect} from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EvaluateApprove from './EvaluateApprove';

const Evaluate = ({navigation ,setModalVisible2}) => {
  const [modalVisible, setModalVisible] = useState(false);

  const handleOpenModal = () => {
    setModalVisible(true);
  }
  
  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const [text, setText] = useState('');

  const handleTextChange = (newText) => {
    if (newText.length <= 320) {
      setText(newText);
    }
  };

  const remainingChars = `${text.length}/${320}`;

  return (
    <View style={{flex:1,justifyContent:"center",}}>
        <View style={styles.container}>
      <View>
      <View
            style={styles.productcard}>
            <Image
              source={require('../../assets/image/home/superfiyat2.jpeg')}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <View style={{marginRight:10,flex:3}}>
            <Text style={styles.productname}>Ürün shelehelehelehelehele</Text>
            <View style={styles.star}>
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon1}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon1}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon1}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon1}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={styles.starIcon1}
              />
              <Text>(0)</Text>
            </View>
            <Text style={styles.price}>425.40 TL</Text>

            </View>
          </View>
      </View>
      <View style={{marginHorizontal:50,alignItems:"center",}}>
      <Text style={{textAlign:"center",fontWeight:"700",fontSize:16,color:"#4d4d4d"}}>Ürünü aşağıdan puanlayabilir ve yorum yazabilirsiniz.</Text>
      <View style={styles.star1}>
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
            </View>
      </View>
      <View style={styles.container2}>
        <TextInput
          multiline
          maxLength={320}
          value={text}
          onChangeText={handleTextChange}
          placeholder="Sorunuzu bu alana yapabilirsiniz."
          style={styles.input}
        />
        <Text style={styles.remainingChars}>{remainingChars}</Text>
      </View>
      <View style={{flexDirection:"row",marginHorizontal:20,}}>
        <Text>check</Text>
        <Text style={{flex:1,fontSize:12}}>Yorumlarda ismimin gözükmesine ve yorum detaylarının site genelinde kullanılmasına izin veriyorum.Aydınlatma metnine ulaşmak için tıklayın</Text>
      </View>
      <View style={styles.buton_container}>
        {/* <LinearGradient
        colors={['#fda13d', '#ff3d4e']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={{paddingHorizontal:5,borderRadius:5,marginRight:10}}
        >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeButton}>Vazgeç</Text>
        </TouchableOpacity>
        </LinearGradient> */}

        <LinearGradient
        colors={['#2fac66', '#009640']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={{paddingHorizontal:5,borderRadius:5,marginLeft:10}}
        >
        <TouchableOpacity onPress={handleOpenModal}>
          <Text style={styles.closeButton}>Onayla</Text>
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
                  <EvaluateApprove setModalVisible={setModalVisible} modalVisible={modalVisible} handleCloseModal={handleCloseModal} setModalVisible2={setModalVisible2}/>
                  </View>
                  </Modal>
        </LinearGradient>
      </View>
    </View>

    </View>
    
  );
};

const styles = StyleSheet.create({
  productcard: {
    flexDirection:"row",
    // width: '95%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    // position: 'relative',
    marginBottom:10,
    borderBottomWidth:1,
    borderBottomColor:"lightgrey"
  },
  productImage: {
    height:80,
    width: '90%',
    margin: 10,
    marginBottom: 10,
    flex:1,
    borderWidth:1,
    borderColor:"lightgrey",
  },
  price: {
    color: "#5b5b5b",
    fontWeight: '700',
    marginLeft: 10,
    marginTop: 5,
  },
  container: {
    backgroundColor: 'white',
    //  flex:1,
     maxHeight:"90%",
    borderWidth: 1,
    borderColor: 'grey',
    borderRadius: 20,
    marginHorizontal:5,
    borderColor:"lightgrey",
  },
   closeButton: {
    paddingVertical: 5,
    paddingHorizontal:25,
    color: 'white',
    borderRadius: 5,
    margin:5,
  },
  container2: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 20,
    borderRadius:8,
     marginBottom:-20,
    maxHeight: 200,
    width: '100%',
    backgroundColor: '#e6e6e6',
    minHeight:"20%",
    textAlignVertical: 'top'
  },
  remainingChars: {
    alignSelf: 'flex-end',
    fontSize: 12,
    backgroundColor:"#e6e6e6",
    borderBottomLeftRadius: 8,
    borderBottomRightRadius:8,
    paddingRight:5
  },
  buton_container:{
    flexDirection:"row",
    justifyContent:"center",
    alignItems:"center",
    marginVertical:15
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
    marginBottom: 5,
    marginLeft: 10,
    color:"#5b5b5b",
    fontWeight:"700"
  },
  star: {
    flexDirection: 'row',
    marginLeft: 10,
  },
  star1: {
    flexDirection: 'row',
    marginLeft: 10,
    margin:10,
  },
  starIcon1: {
    tintColor: 'darkgrey',
    width: 15,
    height: 15,
    marginRight: 5,
  },
  starIcon: {
    tintColor: 'darkgrey',
    width: 25,
    height: 25,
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
export default Evaluate;