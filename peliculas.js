const peliculasContainer = document.getElementById('peliculas');
const textoBusqueda = document.getElementById('textoBusqueda');
const botonBuscar = document.getElementById('botonBuscar');

const urlGhibli = 'https://ghibliapi.vercel.app/films';
let peliculas = []; // Guardaremos todas las películas aquí

// Función para crear tarjeta de película
function crearCardPelicula(pelicula) {
    return `
    <div class="col">
        <div class="card h-100">
            <img src="${pelicula.image}" class="card-img-top" alt="${pelicula.title}">
            <div class="card-body">
                <h5 class="card-title">${pelicula.title}</h5>
                <p class="card-text">
                    <strong>Director:</strong> ${pelicula.director} <br>
                    <strong>Año:</strong> ${pelicula.release_date} <br>
                    <strong>Puntuación:</strong> ${pelicula.rt_score}
                </p>
            </div>
        </div>
    </div>
    `;
}

// Función para mostrar películas en pantalla
function mostrarPeliculas(lista) {
    peliculasContainer.innerHTML = "";
    if (lista.length === 0) {
        peliculasContainer.innerHTML = "<p>No se encontraron películas.</p>";
        return;
    }
    lista.forEach(pelicula => {
        peliculasContainer.innerHTML += crearCardPelicula(pelicula);
    });
}

// Cargar todas las películas desde la API
function cargarPeliculas() {
    fetch(urlGhibli)
        .then(res => res.json())
        .then(datos => {
            peliculas = datos; // Guardamos todas las películas
            mostrarPeliculas(peliculas);
        })
        .catch(error => {
            peliculasContainer.innerHTML = "<p>Error al cargar las películas.</p>";
            console.error(error);
        });
}

// Filtrar películas por título
function buscarPeliculas(termino) {
    const filtradas = peliculas.filter(pelicula =>
        pelicula.title.toLowerCase().includes(termino.toLowerCase())
    );
    mostrarPeliculas(filtradas);
}

// Eventos
botonBuscar.addEventListener('click', () => {
    const termino = textoBusqueda.value.trim();
    buscarPeliculas(termino);
});

// Cargar películas al iniciar
cargarPeliculas();