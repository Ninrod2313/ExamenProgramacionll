import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function Inicio() {
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>ExamenProgramacionIII</Text>

      <Text style={styles.subtitulo}>
        Aplicación de práctica
      </Text>

      <View style={styles.tarjeta}>
        <Text style={styles.texto}>Contador</Text>

        <Text style={styles.numero}>
          {contador}
        </Text>

        <Pressable
          style={styles.boton}
          onPress={() => setContador(contador + 1)}
        >
          <Text style={styles.textoBoton}>
            Incrementar contador
          </Text>
        </Pressable>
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
  },

  subtitulo: {
    fontSize: 17,
    textAlign: "center",
    marginBottom: 30,
  },

  tarjeta: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
  },

  texto: {
    fontSize: 20,
  },

  numero: {
    fontSize: 50,
    fontWeight: "bold",
    marginVertical: 15,
  },

  boton: {
    backgroundColor: "#222",
    padding: 15,
    borderRadius: 10,
  },

  textoBoton: {
    color: "white",
    fontWeight: "bold",
  },
});