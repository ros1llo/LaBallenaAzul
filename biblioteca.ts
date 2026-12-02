interface Libro {
  id: number;
  titulo: string;
  autor: string;
  disponible: boolean;
  categoria: string;
}

const LIMITE_PRESTAMOS = 5;

const libros: Libro[] = [
  { id: 1, titulo: "El Hobbit", autor: "Tolkien", disponible: true, categoria: "Fantasía" },
  { id: 2, titulo: "Dune", autor: "Frank Herbert", disponible: true, categoria: "Ciencia ficción" },
  { id: 3, titulo: "1984", autor: "George Orwell", disponible: false, categoria: "Distopía" }
];

let prestamosActivos = 0;


function mostrarLibros(): void {
    for (const libro of libros) {
    const estado = libro.disponible ? "Disponible" : "Prestado";
    console.log(`${libro.id}. ${libro.titulo} - ${libro.autor} [${libro.categoria}] (${estado})`);
  }
  
}


function buscarLibro(texto: string, categoria?: string): Libro | undefined {
  const busqueda = texto.toLowerCase();

  return libros.find((libro) => {
    const coincideTexto =
      libro.titulo.toLowerCase().includes(busqueda) ||
      libro.autor.toLowerCase().includes(busqueda);

    const coincideCategoria =
      !categoria || libro.categoria.toLowerCase() === categoria.toLowerCase();

    return coincideTexto && coincideCategoria;
  });
}


function prestarLibro(id: number): void {
  const libro = libros.find((libro) => libro.id === id);

  if (!libro) {
    console.log(`Error: no existe ningún libro con el ID ${id}.`);
    return;
  }

  if (!libro.disponible) {
    console.log(`Error: "${libro.titulo}" ya está prestado y no se puede prestar hasta que lo devuelvan.`);
    return;
  }

  if (prestamosActivos >= LIMITE_PRESTAMOS) {
    console.log(`Error: se ha alcanzado el límite de ${LIMITE_PRESTAMOS} préstamos. Devuelve algún libro antes de pedir otro.`);
    return;
  }

  libro.disponible = false;
  prestamosActivos++;
  console.log(`Has cogido prestado "${libro.titulo}". Préstamos activos: ${prestamosActivos}/${LIMITE_PRESTAMOS}.`);
}


function devolverLibro(id: number): void {
  const libro = libros.find((libro) => libro.id === id);

  if (!libro) {
    console.log("El libro no existe.");
    return;
  }

  if (libro.disponible) {
    console.log(`"${libro.titulo}" no está prestado.`);
    return;
  }

  libro.disponible = true;
  if (prestamosActivos > 0) {
    prestamosActivos--;
  }
  console.log(`Has devuelto "${libro.titulo}".`);
}