import React, { useState } from "react";
import { ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function TT() {
    const [loading, setLoading] = useState(true);

    return (
        <SafeAreaView style={styles.container}>
            {loading && (
                <ActivityIndicator
                    style={StyleSheet.absoluteFill}
                    size="large"
                    color="blue"
                />
            )}
            <WebView
                source={{ uri: "https://www.lycamobile.co.uk/en/" }}
                onLoadEnd={() => setLoading(false)}
                style={{ flex: 1 }}
            />
        </SafeAreaView >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
