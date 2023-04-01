import { Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React from 'react'

const Kupon = () => {
    return (
        <TouchableOpacity style={styles.kuponBtn}>
            <Image
                source={require('../../assets/icons/sepet/kupon.png')}
                resizeMode="contain"
                style={{
                    width: 25,
                    height: 25,
                    marginRight: 10,
                    tintColor: '#ff3d4e',
                }}
            />
            <Text style={styles.kupontext}>Kupon Kullan</Text>
        </TouchableOpacity>
    )
}

export default Kupon

const styles = StyleSheet.create({
    kuponBtn: {
        backgroundColor: '#fff',
        padding: 10,
        alignItems: 'flex-start',
        borderRadius: 10,
        justifyContent: 'flex-start',
        flexDirection: 'row',
        borderColor: 'red',
        borderWidth: 1,
        borderColor: '#fda13d',
    },
    kupontext: {
        fontSize: 16,
        color: '#ff3d4e',
        fontWeight: 'bold',
    },
})