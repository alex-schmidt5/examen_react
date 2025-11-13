    export default class Libro {
    constructor(isbn, titulo, autor, genero) {
        this.isbn = isbn;
        this.titulo = titulo;
        this.autor = autor;
        this.genero = genero;
    }

    // Cargar desde localStorage o iniciar vacío
    static items = JSON.parse(localStorage.getItem("libros")) || [];

    static save() {
        localStorage.setItem("libros", JSON.stringify(Libro.items));
    }

    static crear(isbn, titulo, autor, genero) {
        const nuevo = new Libro(isbn, titulo, autor, genero);
        Libro.items.push(nuevo);
        Libro.save();
    }

    static eliminar(isbn) {
        Libro.items = Libro.items.filter((l) => l.isbn !== isbn);
        Libro.save();
    }

    static actualizar(isbn, nuevosDatos) {
        const index = Libro.items.findIndex((l) => l.isbn === isbn);
        if (index !== -1) {
        Libro.items[index] = { ...Libro.items[index], ...nuevosDatos };
        Libro.save();
        }
    }
    }
