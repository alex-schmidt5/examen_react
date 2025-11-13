    import { useState } from "react";

    export default function TablaLibros({ libros, onEliminar, onEditar }) {
    const [editando, setEditando] = useState(null);
    const [editado, setEditado] = useState({});

    const handleGuardar = () => {
        onEditar(editado);
        setEditando(null);
    };

    return (
        <div className="overflow-x-auto">
        <table className="min-w-full border border-[#d6c4b0] text-center text-sm">
            <thead className="bg-[#d9cbb9] text-[#4b3b22]">
            <tr>
                <th className="py-2 px-3 border">ISBN</th>
                <th className="py-2 px-3 border">Título</th>
                <th className="py-2 px-3 border">Autor</th>
                <th className="py-2 px-3 border">Género</th>
                <th className="py-2 px-3 border">Acción</th>
            </tr>
            </thead>
            <tbody className="bg-white">
            {libros.length === 0 ? (
                <tr>
                <td colSpan="5" className="py-3 text-[#5c4522]">
                    No hay libros cargados
                </td>
                </tr>
            ) : (
                libros.map((l) => (
                <tr key={l.isbn} className="border-b hover:bg-[#f7f2eb]">
                    {editando === l.isbn ? (
                    <>
                        <td className="py-2 px-3 border">{l.isbn}</td>
                        <td className="py-2 px-3 border">
                        <input
                            value={editado.titulo}
                            onChange={(e) =>
                            setEditado({ ...editado, titulo: e.target.value })
                            }
                            className="border border-[#bfa48a] rounded px-2 py-1 w-full"
                        />
                        </td>
                        <td className="py-2 px-3 border">
                        <input
                            value={editado.autor}
                            onChange={(e) =>
                            setEditado({ ...editado, autor: e.target.value })
                            }
                            className="border border-[#bfa48a] rounded px-2 py-1 w-full"
                        />
                        </td>
                        <td className="py-2 px-3 border">
                        <input
                            value={editado.genero}
                            onChange={(e) =>
                            setEditado({ ...editado, genero: e.target.value })
                            }
                            className="border border-[#bfa48a] rounded px-2 py-1 w-full"
                        />
                        </td>
                        <td className="py-2 px-3 border space-x-2">
                        <button
                            onClick={handleGuardar}
                            className="bg-[#4e944f] hover:bg-[#387a3b] text-white px-3 py-1 rounded transition"
                        >
                            Guardar
                        </button>
                        <button
                            onClick={() => setEditando(null)}
                            className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded transition"
                        >
                            Cancelar
                        </button>
                        </td>
                    </>
                    ) : (
                    <>
                        <td className="py-2 px-3 border">{l.isbn}</td>
                        <td className="py-2 px-3 border">{l.titulo}</td>
                        <td className="py-2 px-3 border">{l.autor}</td>
                        <td className="py-2 px-3 border">{l.genero}</td>
                        <td className="py-2 px-3 border space-x-2">
                        <button
                            onClick={() => {
                            setEditando(l.isbn);
                            setEditado(l);
                            }}
                            className="bg-[#a67844] hover:bg-[#8b5e2a] text-white px-3 py-1 rounded transition"
                        >
                            Editar
                        </button>
                        <button
                            onClick={() => onEliminar(l.isbn)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                        >
                            Eliminar
                        </button>
                        </td>
                    </>
                    )}
                </tr>
                ))
            )}
            </tbody>
        </table>
        </div>
    );
    }
