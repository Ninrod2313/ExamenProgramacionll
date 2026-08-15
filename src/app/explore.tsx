import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from "react-native";

import { useEstudiantes } from "../context/EstudiantesContext";

export default function Estudiantes() {
  const { estudiantes, agregarEstudiante } = useEstudiantes();

  const [nombre, setNombre] = useState("");

  const agregar = () => {
    if (nombre.trim() === "") {
      return;
    }

    agregarEstudiante(nombre.trim());
    setNombre("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Estudiantes
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre del estudiante"
        value={nombre}
        onChangeText={setNombre}
      />

      <Pressable
        style={styles.boton}
        onPress={agregar}
      >
        <Text style={styles.textoBoton}>
          Agregar estudiante
        </Text>
      </Pressable>

      <Text style={styles.cantidad}>
        Total: {estudiantes.length}
      </Text>

      <FlatList
        data={estudiantes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.estudiante}>
            <Text style={styles.numero}>
              {index + 1}.
            </Text>

            <Text style={styles.nombre}>
              {item.nombre}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#f5f5f5",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },

  boton: {
    backgroundColor: "#222",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  textoBoton: {
    color: "white",
    fontWeight: "bold",
  },

  cantidad: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 15,
  },

  estudiante: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 8,
    flexDirection: "row",
  },

  numero: {
    fontWeight: "bold",
    marginRight: 10,
  },

  nombre: {
    fontSize: 16,
  },
});