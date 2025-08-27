import React from "react";
import { TextInput as RNTextInput, StyleSheet, TextInputProps } from "react-native";

export default function TextInput(props: TextInputProps) {
  return <RNTextInput style={styles.input} {...props} />;
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
});