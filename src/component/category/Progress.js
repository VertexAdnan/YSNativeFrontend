import React, {useState} from 'react';
import {Text, View, Image} from 'react-native';
import Button from '@ant-design/react-native/lib/button';
import Progress from '@ant-design/react-native/lib/progress';
import WhiteSpace from '@ant-design/react-native/lib/white-space';

const ProgressCom = () => {
  const [value, setValue] = useState(40);

  const onAdd = () => {
    let newVal = value + 1;
    if (newVal > 1000) {
      newVal = 0;
    }
    setValue(newVal);
  };

  // const style = {
  //   marginTop: 10,
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   alignItems: 'center',
  // };

  return (
    <View style={{flex:1,marginHorizontal:5}}>
      {/* <Progress percent={90} position="fixed" /> */}
      <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center"}}>
      <Image
        source={require('../../assets/icons/star.png')}
        resizeMode="stretch"
        style={{tintColor: '#ffb400', width: 14, height: 14, marginRight: 5}}
      />
      <Text style={{paddingHorizontal:5}}>5</Text>
      <View
        style={{
          
          flexDirection: 'row',
           justifyContent: 'space-between',
          alignItems: 'center',
          width:"100%",
          flex:1
        }}>
        <View style={{marginRight: 10, height: 4, flex:1}}>
          <Progress
            percent={(value / 1000) * 100}
            barStyle={{color: '#ffb400'}}
          />
        </View>
        <Text>{value}</Text>
      </View>

      </View>
     
      {/* <Button
        style={{ width: 50, marginLeft: 10 }}
        type="ghost"
        size="small"
        onPress={onAdd}>
        (+-)1
      </Button> */}

<View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center",}}>
      <Image
        source={require('../../assets/icons/star.png')}
        resizeMode="stretch"
        style={{tintColor: '#ffb400', width: 14, height: 14, marginRight: 5}}
      />
      <Text style={{paddingHorizontal:5}}>4</Text>
      <View
        style={{
          
          flexDirection: 'row',
           justifyContent: 'space-between',
          alignItems: 'center',
          width:"100%",
          flex:1
        }}>
        <View style={{marginRight: 10, height: 4, flex:1}}>
          <Progress
            percent={(value / 1000) * 100}
            barStyle={{color: '#ffb400'}}
          />
        </View>
        <Text>{value}</Text>
      </View>

      </View>
     
      {/* <Button
        style={{ width: 50, marginLeft: 10 }}
        type="ghost"
        size="small"
        onPress={onAdd}>
        (+-)1
      </Button> */}

<View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center"}}>
      <Image
        source={require('../../assets/icons/star.png')}
        resizeMode="stretch"
        style={{tintColor: '#ffb400', width: 14, height: 14, marginRight: 5}}
      />
      <Text style={{paddingHorizontal:5}}>3</Text>
      <View
        style={{
          
          flexDirection: 'row',
           justifyContent: 'space-between',
          alignItems: 'center',
          width:"100%",
          flex:1
        }}>
        <View style={{marginRight: 10, height: 4, flex:1}}>
          <Progress
            percent={(value / 1000) * 100}
            barStyle={{color: '#ffb400'}}
          />
        </View>
        <Text>{value}</Text>
      </View>

      </View>
     
      {/* <Button
        style={{ width: 50, marginLeft: 10 }}
        type="ghost"
        size="small"
        onPress={onAdd}>
        (+-)1
      </Button> */}
      <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center"}}>
      <Image
        source={require('../../assets/icons/star.png')}
        resizeMode="stretch"
        style={{tintColor: '#ffb400', width: 14, height: 14, marginRight: 5}}
      />
      <Text style={{paddingHorizontal:5}}>2</Text>
      <View
        style={{
          
          flexDirection: 'row',
           justifyContent: 'space-between',
          alignItems: 'center',
          width:"100%",
          flex:1
        }}>
        <View style={{marginRight: 10, height: 4, flex:1}}>
          <Progress
            percent={(value / 1000) * 100}
            barStyle={{color: '#ffb400'}}
          />
        </View>
        <Text>{value}</Text>
      </View>

      </View>
     
      {/* <Button
        style={{ width: 50, marginLeft: 10 }}
        type="ghost"
        size="small"
        onPress={onAdd}>
        (+-)1
      </Button> */}
      <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center"}}>
      <Image
        source={require('../../assets/icons/star.png')}
        resizeMode="stretch"
        style={{tintColor: '#ffb400', width: 14, height: 14, marginRight: 5}}
      />
      <Text style={{paddingHorizontal:5}}>1</Text>
      <View
        style={{
          
          flexDirection: 'row',
           justifyContent: 'space-between',
          alignItems: 'center',
          width:"100%",
          flex:1
        }}>
        <View style={{marginRight: 10, height: 4, flex:1}}>
          <Progress
            percent={(value / 1000) * 100}
            barStyle={{color: '#ffb400'}}
          />
        </View>
        <Text>{value}</Text>
      </View>

      </View>
     
      {/* <Button
        style={{ width: 50, marginLeft: 10 }}
        type="ghost"
        size="small"
        onPress={onAdd}>
        (+-)1
      </Button> */}


      
    </View>
  );
};

export default ProgressCom;
