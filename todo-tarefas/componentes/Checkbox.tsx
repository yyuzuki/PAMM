import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type CheckboxProps = {
  checked: boolean;
  onToggle: () => void;
};

export default function Checkbox({ checked, onToggle }: CheckboxProps) {
  return (
    <TouchableOpacity
      style={[styles.checkbox, checked && styles.checkboxChecked]}
      onPress={onToggle}
    >
      {checked && <Text style={styles.checkmark}>✔</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#007bff",
    borderRadius: 4,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#007bff",
  },
  checkmark: {
    color: "#fff",
    fontSize: 16,
  },
});