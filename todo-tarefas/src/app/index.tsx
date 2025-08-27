import React, { useState } from "react";
import { View, FlatList, Text, StyleSheet } from "react-native";
import Title from "@/componentes/titulo";
import TextInput from "@/componentes/textInput";
import Button from "@/componentes/button";
import ListItem from "@/componentes/listItem";

type Task = {
  id: string;
  text: string;
  done: boolean;
};

export default function TodoList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  function addTask() {
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), text: newTask, done: false }]);
    setNewTask("");
  }

  function toggleTask(id: string) {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter(t => t.id !== id));
  }

  return (
    <View style={styles.container}>
      <Title>Lista de Tarefas</Title>

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Digite uma tarefa..."
          value={newTask}
          onChangeText={setNewTask}
        />
        <Button onPress={addTask}>Adicionar</Button>
      </View>

      {tasks.length === 0 ? (
        <Text style={styles.empty}>Nenhuma tarefa ainda ✨</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ListItem
              text={item.text}
              done={item.done}
              onToggle={() => toggleTask(item.id)}
              onDelete={() => deleteTask(item.id)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
  inputRow: { flexDirection: "row", marginBottom: 20 },
  empty: { textAlign: "center", color: "#6c757d", marginTop: 20 },
});