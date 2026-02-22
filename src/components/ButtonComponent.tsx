import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { PRIMARY_COLOR } from "../commons/constants";

interface Props {
    buttonText: string;
    onPress: () => void;
}

export const ButtonComponent = ({ buttonText, onPress }: Props) => {
return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.text}>{buttonText}</Text>
    </TouchableOpacity>
);
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: PRIMARY_COLOR,
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 10,  
},
    text: {
        color: "#fff",
        fontWeight: "bold",
},
});