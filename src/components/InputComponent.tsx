import React from "react";
import { TextInput, StyleSheet, KeyboardTypeOptions } from "react-native";

interface Props {
  placeholder: string;
  keyboardType: KeyboardTypeOptions;
  handleChangeValue: (name: string, value: string) => void;
  name: string;
  isPassword?: boolean;
}

export const InputComponent = ({
  placeholder,
  keyboardType,
  handleChangeValue,
  name,
  isPassword = false,
}: Props) => {
  return (
    <TextInput
      placeholder={placeholder}
      keyboardType={keyboardType}
      secureTextEntry={isPassword}
      style={styles.input}
      onChangeText={(value) => handleChangeValue(name, value)}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },
});