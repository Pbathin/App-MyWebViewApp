import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Home from "../../components/Home/Home";

export default function TT() {
    const [loading, setLoading] = useState(true);

    return (
        <SafeAreaView style={styles.container}>
            {/* {loading && (
                <ActivityIndicator
                    style={StyleSheet.absoluteFill}
                    size="large"
                    color="blue"
                />
            )} */}
            <Home />
        </SafeAreaView >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
