import React, { createContext, useContext, useState } from "react";

type Estudiante = {
  id: number;
  nombre: string;
};

type EstudiantesContextType = {
  estudiantes: Estudiante[];
  agregarEstudiante: (nombre: string) => void;
};

const EstudiantesContext = createContext<
  EstudiantesContextType | undefined
>(undefined);

export function EstudiantesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([
    { id: 1, nombre: "Ana López" },
    { id: 2, nombre: "Carlos Pérez" },
    { id: 3, nombre: "María García" },
    { id: 4, nombre: "Juan Martínez" },
  ]);

  const agregarEstudiante = (nombre: string) => {
    const nuevoEstudiante: Estudiante = {
      id: Date.now(),
      nombre: nombre,
    };

    setEstudiantes([...estudiantes, nuevoEstudiante]);
  };

  return (
    <EstudiantesContext.Provider
      value={{
        estudiantes,
        agregarEstudiante,
      }}
    >
      {children}
    </EstudiantesContext.Provider>
  );
}

export function useEstudiantes() {
  const context = useContext(EstudiantesContext);

  if (!context) {
    throw new Error(
      "useEstudiantes debe utilizarse dentro de EstudiantesProvider"
    );
  }

  return context;
}