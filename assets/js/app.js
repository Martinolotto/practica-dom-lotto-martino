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

//boton eliminar
const formAgregar = document.getElementById('form-agregar');
const inputNombre = document.getElementById('nombre');
const inputImagen = document.getElementById('imagen');
const contenedorCards = document.getElementById('contenedor-cards');

function renderizarProductos(lista) {
    contenedorCards.innerHTML = '';

    lista.forEach(function(personaje) {
        const { id, nombre, imagen } = personaje;

        const cardHTML = `
            <div class="col">
                <div class="card h-100 shadow-sm card-heroe">
                    <img src="${imagen}" class="card-img-top" alt="${nombre}" style="height: 250px; object-fit: cover;">
                    <div class="card-body text-center">
                        <h5 class="card-title">${nombre}</h5>
                        <button class="btn btn-danger btn-sm w-100 mt-2 btn-eliminar" data-id="${id}">Eliminar</button>
                    </div>
                </div>
            </div>
        `;
        contenedorCards.innerHTML += cardHTML;
    });
}
renderizarProductos(personajes);

// agregar un nuevo personaje desde el formulario
formAgregar.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Evitamos que la pagina se recargue al enviar

    const nuevoPersonaje = {
        id: Date.now(),         nombre: inputNombre.value.trim(),
        imagen: inputImagen.value.trim()
    };

    personajes.push(nuevoPersonaje);

   
    renderizarProductos(personajes);

    formAgregar.reset();
});

// eliminar un personaje 
contenedorCards.addEventListener('click', function(evento) {
   
    if (evento.target.classList.contains('btn-eliminar')) {
        
        const idEliminar = parseInt(evento.target.getAttribute('data-id'));

        
        const indice = personajes.findIndex(function(p) {
            return p.id === idEliminar;
        });

        
        if (indice !== -1) {
            personajes.splice(indice, 1);
            
        
            renderizarProductos(personajes);
        }
    }
});