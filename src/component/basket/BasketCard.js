import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const BasketCard = () => {
    return (
        <View style={styles.container}>
            <View style={styles.companyInfo}>
                <Text style={styles.text}>Satıcı :
                    <Text style={styles.companyName}> Alanşanslı</Text>
                </Text>
                <Text style={styles.shippingInfo}>
                    En geç <Text style={styles.shippingDate}>6 Şubat 2023</Text> Tarihinde Kargoda
                </Text>
            </View>
            <View style={styles.productInfo}>
                <Image
                    source={require('../../assets/image/category/boya.webp')}
                    resizeMode='cover'
                    style={styles.productImage}
                />
                <View style={styles.productAll}>
                    <Text style={styles.productName}>Hikoki WH18DD 18V/5Ah. 140Nm Kömürsüz Şarjlı
                        Darbeli Torklu Vidalama</Text>
                    <View style={styles.featFull}>
                        <View style={styles.feat_price_container}>
                            <View style={styles.featureContainer}>
                                <Text style={styles.feature}>Özellik : </Text>
                                <Text style={styles.featFull}>24V - Yeşil</Text>
                            </View>
                            <View style={styles.priceContainer}>
                                <Text style={styles.prevPrice}>2400,00</Text>
                                <Text style={styles.price}>1850,00TL</Text>
                            </View>
                        </View>
                        <View style={styles.cargoIcon}>
                            <Image
                                source={require('../../assets/icons/sepet/hizlicargo.png')}
                                resizeMode='contain'
                                
                            />
                        </View>
                    </View>
                </View>
            </View>
            <View style={styles.count_cargo}>
                <Text><Text>Kargo Bedava</Text>olması için sepetinize 50,00TL daha ürün ekleyin.</Text>
                <View>
                    <Image source={require('../../assets/icons/back.png')} style={{
                        width: 25,
                        height: 25,
                        marginRight: 10,
                        tintColor: '#ff3d4e',
                    }} />
                    <Text>10</Text>
                    <Image source={require('../../assets/icons/back.png')} style={{
                        width: 25,
                        height: 25,
                        marginRight: 10,
                        tintColor: '#ff3d4e',
                    }} />
                    <Image source={require('../../assets/icons/back.png')} style={{
                        width: 25,
                        height: 25,
                        marginRight: 10,
                        tintColor: '#ff3d4e',
                    }} />
                </View>
            </View>
        </View>
    )
}

export default BasketCard

const styles = StyleSheet.create({
    container: {
        borderWidth: 1,
        borderColor: '#fda13d',
        marginVertical: 10,
        borderRadius: 10,
    },
    companyInfo: {
        borderBottomWidth: 1,
        borderColor: '#fda13d',
        justifyContent: 'space-between',
        flexDirection: 'row',
        padding: 10,
        textAlign: 'center',
    },
    text: {
        fontWeight: 'bold',
        color: 'black',
    },
    companyName: {
        color: '#ff6000',
        fontWeight: '400',
    },
    shippingInfo: {
        color: 'black',
        fontSize: 13,
    },
    shippingDate: {
        fontWeight: 'bold',
        color: 'black',
    },
    //? productInfo styles
    productInfo: {
        flexDirection: 'row',
        padding: 10,
        borderWidth: 1,
        borderColor: '#fda13d',
        alignItems: 'center',       
    },
    productImage:{        
        borderWidth:1,
        borderColor: '#fda13d',        
        marginRight:10,
        height:100,
        width:100,        
    },
    productAll: {
        flex: 1,
        flexDirection: 'column',
    },
    productName: {
        flexWrap: 'wrap',
        marginBottom: 10,
    },
    featFull: {
        flexDirection: 'row',
        alignItems: 'center',

    },
    feat_price_container: {
        marginRight: 30,  //cargo icon için mesafe
    },
    featureContainer: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    feature: {
        fontWeight: 'bold',
        color: 'black',
    },
    priceContainer: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    prevPrice: {
        textDecorationLine: 'line-through',
        marginRight: 2,
        fontSize: 16,
    },
    price: {
        fontWeight: 'bold',
        fontSize: 18,
        color: 'black',
    },
    cargoIcon:{
        marginLeft: 10,        
    },
    count_cargo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 10,
        marginBottom: 5,
    },
})