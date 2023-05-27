import React, {useState ,useEffect} from 'react';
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


const EvaluateApprove = ({navigation,setModalVisible,modalVisible,setModalVisible1,setModalVisible2}) => {
  

  const handleOpenModal = () => {
    setModalVisible(true);
  }
  
  const handleCloseModal = () => {
    setModalVisible(false);
    setModalVisible2(false);
  };
  
  return (
    <View style={styles.container}>
        <View style={{paddingVertical:30,borderWidth:1,borderColor:"#e6e6e6",borderRadius:5}}>
        <Image
                source={require('../../assets/icons/thanks.png')}
                resizeMode="cover"
                style={styles.starIcon}
              />   
        {/* <Text style={{textAlign:"center",fontWeight:"700",fontSize:16,color:"#4d4d4d"}}>Teşekkür Ederiz</Text> */}
      <View style={styles.container2}>
        <Text style={{color:"#5b5b5b", fontWeight:"500",marginBottom:10,textAlign:"center"}} >Diğer müşterilerimizin bu ürün hakkında bilgi almasına katkı sağladığınız için teşekkür ederiz.</Text>
      </View>
      <View style={styles.buton_container}>
        <LinearGradient
        colors={['#fda13d', '#ff3d4e']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={{paddingHorizontal:5,borderRadius:5,marginRight:10}}
        >
        <TouchableOpacity onPress={handleCloseModal}>
          <Text style={styles.closeButton}>Kapat</Text>
        </TouchableOpacity>
        </LinearGradient>
      </View>

        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  productcard: {
    flexDirection:"row",
    width: '95%',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    position: 'relative',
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
    fontSize: 16,
    color: '#252525',
    fontWeight: '600',
    marginLeft: 10,
    marginTop: 5,
  },
  container: {
     backgroundColor: 'white',
    // flex: 1,
    borderWidth: 1,
    borderColor: 'grey',
    justifyContent:"center",
    alignItems:"center",
    borderRadius:10,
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

  buton_container:{
    flexDirection:"row",
    justifyContent:"center",
    alignItems:"center",
    marginVertical:15,
  },
 
  productname: {
    marginBottom: 5,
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
  starIcon: {
    alignSelf:"center",
    resizeMode:"contain",
    width:100

  },
});
export default EvaluateApprove;