import React from "react";
import { Text, StyleSheet } from "react-native";

interface Props {
    title: string;
}

export const TitleComponent = ({ title }: Props) => {
    return <Text style={styles.title}>{title}</Text>;
};

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
    },
});