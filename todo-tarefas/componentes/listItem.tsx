import React from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import Checkbox from "./Checkbox";
import Label from "./label";

type ListItemProps = {
  text: string;
  done: boolean;
  onToggle: () => void;
  onDelete: () => void;
};

export default function ListItem({ text, done, onToggle, onDelete }: ListItemProps) {
  return (
    <View style={styles.listItem}>
      <Checkbox checked={done} onToggle={onToggle} />
      <Label done={done}>{text}</Label>
      <TouchableOpacity onPress={onDelete}>
        <Text style={styles.delete}>🗑</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  delete: {
    fontSize: 18,
    marginLeft: 10,
  },
});