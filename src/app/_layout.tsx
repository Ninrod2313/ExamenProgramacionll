import { Tabs } from "expo-router";
import { EstudiantesProvider } from "../context/EstudiantesContext";

export default function Layout() {
  return (
    <EstudiantesProvider>
      <Tabs>
        <Tabs.Screen
          name="index"
          options={{
            title: "Inicio",
          }}
        />

        <Tabs.Screen
          name="explore"
          options={{
            title: "Estudiantes",
          }}
        />

        <Tabs.Screen
          name="estadisticas"
          options={{
            title: "Estadísticas",
          }}
        />
      </Tabs>
    </EstudiantesProvider>
  );
}