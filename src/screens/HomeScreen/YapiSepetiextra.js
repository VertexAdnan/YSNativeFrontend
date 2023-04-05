import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  Image,
  ScrollView,
} from 'react-native';
import Footyer from '../../component/home/Footyer';

const YapiSepetiextra = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={{flex: 1}}>
        <View style={styles.header}>
          <Image
            source={require('../../assets/image/home/extra/top.png')}
            resizeMode="stretch"
            style={styles.topImage}
          />
          <Image
            source={require('../../assets/image/home/extra/extra.png')}
            resizeMode="stretch"
            style={styles.altImage}
          />
        </View>
        <View style={styles.body}>
          <Image
            source={require('../../assets/image/home/extra/deneysetleri1-min.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
          <Image
            source={require('../../assets/image/home/extra/beyazesya2-min.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
          <Image
            source={require('../../assets/image/home/extra/banyotekstili10.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
          <Image
            source={require('../../assets/image/home/extra/avurunleri3-min.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
          <Image
            source={require('../../assets/image/home/extra/avizeaplik12-min.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
          <Image
            source={require('../../assets/image/home/extra/temizlikurunleri8-min.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
          <Image
            source={require('../../assets/image/home/extra/telefonaksesuar5-min.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
          <Image
            source={require('../../assets/image/home/extra/petshop9-min.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
          <Image
            source={require('../../assets/image/home/extra/mobilyahirdavat6-min.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
          <Image
            source={require('../../assets/image/home/extra/kırtasiye4-min.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
          <Image
            source={require('../../assets/image/home/extra/evyasam11-min.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
          <Image
            source={require('../../assets/image/home/extra/dosemeurunleri7-min.jpg')}
            resizeMode="stretch"
            style={styles.bodyImage}
          />
        </View>
        <View style={styles.cizgi} />
        <Footyer />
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
    width: '100%',
    height: 220,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,

    elevation: 8,
  },
  topImage: {
    width: '100%',
    height: '25%',
  },
  altImage: {
    width: '100%',
    height: '70%',
  },
  body: {
    padding: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  bodyImage: {
    width: '47%',
    height: 130,
    margin: 5,
    borderRadius: 20,
  },
  cizgi: {
    borderBottomWidth: 2,
    marginTop: 40,
    marginBottom: 30,
    borderColor: 'darkgrey',
  },
});

export default YapiSepetiextra;
