import { useRouter } from 'expo-router'
import React from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import data from '../../constants/data.json'

const Home = () => {
    const router = useRouter()

    const handleIconPress = (url, name) => {
        router.push({
            pathname: '/webview',
            params: { url, name }
        })
    }

    return (
        <View style={styles.container}>
            <View style={styles.iconRow}>
                {
                    data.data.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.iconContainer}
                            onPress={() => handleIconPress(item.url, item.name)}
                        >
                            <Image
                                source={{ uri: item.img }}
                                style={styles.icon}
                                resizeMode="contain"
                            />
                            <Text style={styles.iconName}>{item.name}</Text>
                        </TouchableOpacity>
                    ))
                }
            </View>
        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    iconRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    iconContainer: {
        alignItems: 'center',
        margin: 10,
        padding: 10,
    },
    icon: {
        width: 60,
        height: 60,
        marginBottom: 5,
    },
    iconName: {
        fontSize: 12,
        textAlign: 'center',
    }
})