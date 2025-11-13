import { useState, useEffect } from "react";
import FormularioLibro from "./components/FormularioLibro";
import TablaLibros from "./components/TablaLibros";

export default function App() {
  const [libros, setLibros] = useState(() => {
    const guardados = localStorage.getItem("libros");
    return guardados ? JSON.parse(guardados) : [];
  });

  useEffect(() => {
    localStorage.setItem("libros", JSON.stringify(libros));
  }, [libros]);

  const agregarLibro = (nuevo) => setLibros([...libros, nuevo]);
  const eliminarLibro = (isbn) =>
    setLibros(libros.filter((l) => l.isbn !== isbn));
  const editarLibro = (actualizado) =>
    setLibros(libros.map((l) => (l.isbn === actualizado.isbn ? actualizado : l)));

  return (
    <div className="bg-[#f5efe6] min-h-screen flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-4xl border border-[#bfa48a]">
        <h1 className="text-3xl font-extrabold text-center text-[#5c4522] mb-8 tracking-wide">
          Gestor de Biblioteca Personal
        </h1>

        <div className="mb-8">
          <FormularioLibro onAgregar={agregarLibro} />
        </div>

        <TablaLibros
          libros={libros}
          onEliminar={eliminarLibro}
          onEditar={editarLibro}
        />
      </div>
    </div>
  );
}
