import React from "react";
import { TextInput, StyleSheet } from "react-native";

const CustomInput = ({ value, onChangeText, placeholder, keyboardType }) => {
    return (
        <TextInput
            style={styles.input}
            placeholder={placeholder}
            onChangeText={onChangeText}
            value={value}
            keyboardType={keyboardType}
        />
    );
};

const styles = StyleSheet.create({
    input: {
        padding: 10,
        borderWidth: 1,
        borderColor: "#0000",
        borderRadius: 10,
        width: "80%",
        marginBottom: 20,
        backgroundColor: "#8DDCD5",
        fontSize: 18,
    },
});

export default CustomInput;