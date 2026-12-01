interface Libro {
  id: number;
  titulo: string;
  autor: string;
  disponible: boolean;
}

const LIMITE_PRESTAMOS = 3;

const libros: Libro[] = [
  { id: 1, titulo: "El Hobbit", autor: "Tolkien", disponible: true },
  { id: 2, titulo: "Dune", autor: "Frank Herbert", disponible: true },
  { id: 3, titulo: "1984", autor: "George Orwell", disponible: false }
];

let prestamosActivos = 0;


function mostrarLibros(): void {
  
}


function buscarLibro(titulo: string): Libro | undefined {
  return libros.find(
    (libro) => libro.titulo.toLowerCase() === titulo.toLowerCase()
  );
}


function prestarLibro(id: number): void {
  
}


function devolverLibro(id: number): void {
  
}