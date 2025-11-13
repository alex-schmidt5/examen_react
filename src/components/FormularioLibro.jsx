    import { useState } from "react";

    export default function FormularioLibro({ onAgregar }) {
    const [isbn, setIsbn] = useState("");
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [genero, setGenero] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isbn || !titulo) return;
        onAgregar({ isbn, titulo, autor, genero });
        setIsbn("");
        setTitulo("");
        setAutor("");
        setGenero("");
    };

    return (
        <form
        onSubmit={handleSubmit}
        className="flex flex-wrap gap-3 justify-center mb-5"
        >
        <input
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
            placeholder="ISBN"
            className="border border-[#bfa48a] rounded-lg px-3 py-2 w-32 focus:outline-none focus:ring-2 focus:ring-[#a78b71]"
        />
        <input
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Título"
            className="border border-[#bfa48a] rounded-lg px-3 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-[#a78b71]"
        />
        <input
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            placeholder="Autor"
            className="border border-[#bfa48a] rounded-lg px-3 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-[#a78b71]"
        />
        <input
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
            placeholder="Género"
            className="border border-[#bfa48a] rounded-lg px-3 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-[#a78b71]"
        />
        <button
            type="submit"
            className="bg-[#4e944f] text-white rounded-lg px-4 py-2 hover:bg-[#387a3b] transition"
        >
            Agregar
        </button>
        </form>
    );
    }
