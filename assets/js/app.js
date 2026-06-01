const personajes = [
  { 
    id: 1, 
    nombre: "A-Bomb", 
    imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/1-a-bomb.jpg" 
  },
  { 
    id: 2, 
    nombre: "Abe Sapien", 
    imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/2-abe-sapien.jpg" 
  },
  { 
    id: 3, 
    nombre: "Abin Sur", 
    imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/3-abin-sur.jpg" 
  },
  { 
    id: 4, 
    nombre: "Abomination", 
    imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/4-abomination.jpg" 
  },
  { 
    id: 5, 
    nombre: "Abraxas", 
    imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/5-abraxas.jpg" 
  },
];

const contenedorCards = document.getElementById('contenedor-cards');
const inputFiltro = document.getElementById('input-filtro');
const btnFiltro = document.getElementById('btn-filtro');

function renderizarProductos(lista) {
   
    contenedorCards.innerHTML = '';

    
    lista.forEach(function(personaje) {
      
        const { nombre, imagen } = personaje;

        const cardHTML = `
            <div class="col">
                <div class="card h-100 shadow-sm card-heroe">
                    <img src="${imagen}" class="card-img-top" alt="${nombre}" style="height: 250px; object-fit: cover;">
                    <div class="card-body text-center">
                        <h5 class="card-title">${nombre}</h5>
                    </div>
                </div>
            </div>
        `;
        contenedorCards.innerHTML += cardHTML;
    });
}

renderizarProductos(personajes);

// filtrar
function filtrarPersonajes() {
    const textoBusqueda = inputFiltro.value.toLowerCase().trim();

    const personajesFiltrados = personajes.filter(function(personaje) {
        return personaje.nombre.toLowerCase().includes(textoBusqueda);
    })
    renderizarProductos(personajesFiltrados);
}

btnFiltro.addEventListener('click', filtrarPersonajes);



