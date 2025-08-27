import React from "react";
import { Text, StyleSheet } from "react-native";

type LabelProps = {
  children: React.ReactNode;
  done?: boolean;
};

export default function Label({ children, done = false }: LabelProps) {
  return (
    <Text style={[styles.label, done && styles.labelDone]}>{children}</Text>
  );
}

const styles = StyleSheet.create({
  label: {
    flex: 1,
    fontSize: 16,
  },
  labelDone: {
    textDecorationLine: "line-through",
    color: "#6c757d",
  },
});