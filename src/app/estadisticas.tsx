import React from "react";
import { View, Text, StyleSheet } from "react-native";

import { useEstudiantes } from "../context/EstudiantesContext";

export default function Estadisticas() {
  const { estudiantes } = useEstudiantes();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Estadísticas
      </Text>

      <View style={styles.tarjeta}>
        <Text style={styles.texto}>
          Estudiantes registrados
        </Text>

        <Text style={styles.numero}>
          {estudiantes.length}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  tarjeta: {
    backgroundColor: "white",
    padding: 30,
    borderRadius: 15,
    alignItems: "center",
  },

  texto: {
    fontSize: 20,
  },

  numero: {
    fontSize: 50,
    fontWeight: "bold",
    marginTop: 15,
  },
});