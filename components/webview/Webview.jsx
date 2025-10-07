import { useLocalSearchParams, useNavigation } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function WebViewScreen() {
    const navigation = useNavigation();
    const { url } = useLocalSearchParams()
    const { name } = useLocalSearchParams()
    useEffect(() => {
        navigation.setOptions({
            headerTitle: name,
            headerShown: true,
            headerTitleStyle: {
                fontSize: 16,
                color: '#000',
            },
        });
    }, []);

    return (
        <View style={styles.container}>
            {url && (
                <WebView
                    source={{ uri: typeof url === 'string' ? url : String(url) }}
                    style={styles.webView}
                />
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        height: 60,
        backgroundColor: '#f8f8f8',
        justifyContent: 'center',
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    closeButton: {
        padding: 10,
    },
    closeButtonText: {
        fontSize: 16,
        color: '#007AFF',
        fontWeight: '600',
    },
    webView: {
        flex: 1,
    }
})
