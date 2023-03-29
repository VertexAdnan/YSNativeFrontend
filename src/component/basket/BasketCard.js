import { Image, StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from 'react-native'
import React from 'react'

const BasketCard = () => {
    const [count, setCount] = React.useState(10)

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
                    resizeMode='contain'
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
                                style={{textColor:'white'}}                                                           
                            />
                        </View>
                    </View>
                </View>
            </View>
            <View style={styles.countProductContainer}>
                <Text style={styles.count_text}>
                    <Text style={styles.kargo_bedava}>Kargo Bedava</Text> olması için sepetinize <Text style={{ fontWeight: 'bold' }}>50,00TL</Text> daha ürün ekleyin.
                </Text>
                <View style={styles.countProductIcons}>
                    <TouchableOpacity onPress={()=>setCount(count - 1 )}>
                        <Text style={styles.count_icon} >{'<'}</Text>
                    </TouchableOpacity>
                    <Text style={styles.count}>{count}</Text>
                    <TouchableOpacity onPress={()=>setCount(count + 1 )}>
                        <Text style={styles.count_icon}>{'>'}</Text>
                    </TouchableOpacity>
                </View>
                <Image source={require('../../assets/icons/sepet/delete-basket.png')} style={[styles.count_icon, styles.delete]} />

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
        // borderWidth: 1,
        // borderColor: '#fda13d',
        alignItems: 'center',
    },
    productImage: {
        // borderWidth: 1,
        // borderColor: '#fda13d',
        marginRight: 10,
        height: 100,
        width: 100,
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
    cargoIcon: {
        marginLeft: 10,
    },
    countProductContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        marginBottom: 5,
    },
    count_text: {
        flex: 0.65,
        flexWrap: 'wrap'

    },
    kargo_bedava: {
        color: '#4abef7',
        fontWeight: 'bold',
    },
    countProductIcons: {
        flex: 0.35,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor:'#e6e6e6',        
        borderTopRightRadius: 5,
        borderTopLeftRadius: 5,
        borderBottomRightRadius: 5,
        borderBottomLeftRadius: 5,        
        marginRight: 10,
    },
    count_icon: {
        fontSize:20,
        fontWeight: 'bold',
        // tintColor: 'white',
        paddingVertical: 5,
        paddingHorizontal: 10,        
    },
    count: {
        borderLeftWidth: 2,
        borderRightWidth: 2,
        borderColor:'#e6e6e6', 
        paddingVertical: 5,
        paddingHorizontal: 10,
        fontSize:18,        
        // marginHorizontal: 5,
    },
    delete: {
        tintColor: '#ff3d4e',
        width: 20,
        height: 20,
    },
})