import React, {useEffect, useState, useContext} from 'react';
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
import Approve from './Approve';
import { AuthContext } from "../../context/AuthContext";

const ProductReview = ({navigation,setModalVisibleQ,name,p_id,image,rate,price,seller_id}) => {
  const { userInfo } = useContext(AuthContext);

  const [modalVisible, setModalVisible] = useState(false);

  const handleOpenModal = () => {
    postQa();
    setModalVisible(true);
    
  }
  useEffect(()=>{console.log(qa)},[postQa])

  
  
  const handleCloseModal = () => {
    setModalVisibleQ(false);
  };

  const [text, setText] = useState('');

  const handleTextChange = (newText) => {
    if (newText.length <= 320) {
      setText(newText);
    }
  };

  const remainingChars = `${text.length}/${320}`;
  //////////////////////////////api
  const [isPosting, setIsPosting] = useState(false);


  const [qa, setQa] = useState([]);
  function postQa() {
    const request = {
      customer_id: userInfo?.customer_id,
      seller_id: seller_id,
      message: text,
      product_id: p_id, //OPTIONAL
    };
    //  API URL:qa/addquestion
    fetch("http://193.31.116.20/qa/addquestion", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        setQa(data);
        // console.log(qa);
        // console.log(text);
      })
      .catch((error) => {
        console.error(error);
      });
  }
  // function postQa() {
  //   if (isPosting) {
  //     return;
  //   }
  
  //   setIsPosting(true);
  
  //   const request = {
  //     customer_id: "3356",
  //     seller_id: 2,
  //     message: text,
  //     product_id: p_id, //OPTIONAL
  //   };
  //   //  API URL:qa/addquestion
  //   fetch("http://193.31.116.20/qa/addquestion", {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //     body: JSON.stringify(request),
  //   })
  //     .then((response) => {
  //       if (!response.ok) {
  //         throw new Error("Network response was not ok");
  //       }
  //       return response.json();
  //     })
  //     .then((data) => {
  //       setQa(data);
  //       console.log(qa);
  //       console.log(text);
  //     })
  //     .catch((error) => {
  //       console.error(error);
  //     })
  //     .finally(() => {
  //       setIsPosting(false);
  //     });
  // }
  

  return (
    <View style={{flex:1,justifyContent:"center",}}>
        <View style={styles.container}>
      <View>
      <View
            style={styles.productcard}>
            <Image
              source={{uri:image}}
              resizeMode="stretch"
              style={styles.productImage}
            />
            <View style={{marginRight:10,flex:3}}>
            <Text style={styles.productname}>{name}</Text>
            <View style={styles.star}>
        
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={[
                  styles.starIcon,
                  { tintColor: rate >= 1 ? "#ffd700" : "darkgrey" },
                ]}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={[
                  styles.starIcon,
                  { tintColor: rate >= 2 ? "#ffd700" : "darkgrey" },
                ]}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={[
                  styles.starIcon,
                  { tintColor: rate >= 3 ? "#ffd700" : "darkgrey" },
                ]}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={[
                  styles.starIcon,
                  { tintColor: rate >= 4 ? "#ffd700" : "darkgrey" },
                ]}
              />
              <Image
                source={require('../../assets/icons/star.png')}
                resizeMode="stretch"
                style={[
                  styles.starIcon,
                  { tintColor: rate >= 5 ? "#ffd700" : "darkgrey" },
                ]}
              />
              <Text>({rate})</Text>
            </View>
            <Text style={styles.price}>{price} TL</Text>

            </View>
          </View>
      </View>
      <Text style={{textAlign:"center",fontWeight:"700",fontSize:16,color:"#4d4d4d"}}>Satıcıya Sor?</Text>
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
      <View style={styles.buton_container}>
        <LinearGradient
        colors={['#fda13d', '#ff3d4e']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={{paddingHorizontal:5,borderRadius:5,marginRight:10}}
        >
        <TouchableOpacity onPress={handleCloseModal}>
          <Text style={styles.closeButton}>Vazgeç</Text>
        </TouchableOpacity>
        </LinearGradient>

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
                  <Approve setModalVisible={setModalVisible} modalVisible={modalVisible} handleCloseModal={handleCloseModal} setModalVisibleQ={setModalVisibleQ}/>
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
    margin: 10,
    // position: 'relative',
    marginBottom:10,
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
     maxHeight:"90%",
    minHeight:"60%",
    borderWidth: 1,
    borderColor: 'grey',
    borderRadius: 20,
    marginHorizontal:5,
    minWidth:"90%",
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
    // alignItems: 'center',
    // justifyContent: 'center',
    padding: 16,    
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 20,
    borderRadius:8,
     marginBottom:-20,
    maxHeight: "100%",
    minWidth: '100%',
    maxWidth:"100%",
    backgroundColor: '#e6e6e6',
     minHeight:"30%",
    textAlignVertical: 'top',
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
    marginBottom:15,
    // flex:1,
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
export default ProductReview;
