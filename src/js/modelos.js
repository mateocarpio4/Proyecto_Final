import '../css/style.css';
import 'flowbite';

const contenedor = document.getElementById("contenedor-motos");

const cargarModelos = async () => {
  try {
    const respuesta = await fetch("/data/modelos.json");
    if (!respuesta.ok) throw new Error("Error al cargar modelos");

    const datos = await respuesta.json();
    contenedor.innerHTML = "";

    datos.forEach((moto) => {
      contenedor.innerHTML += `
        <div class="p-6 bg-violet-500 rounded-xl shadow-lg border hover:border-orange-600 transition">
          <div class="h-48 flex items-center justify-center mb-4 overflow-hidden">
            <img src="${moto.imagen}" class="h-full object-contain hover:scale-110 transition" alt="${moto.nombre}">
          </div>

          <h2 class="font-bold text-lg mb-2">${moto.nombre}</h2>
          <span class="text-orange-600 font-bold text-xl mb-2 block">$${moto.precio}</span>

          <button
            data-nombre="${moto.nombre}"
            data-precio="${moto.precio}"
            class="btn-agregar w-full bg-orange-600 hover:bg-orange-500 py-2 rounded-lg mt-4 font-bold">
            Agregar al carrito
          </button>
        </div>
      `;
    });

  } catch (error) {
    contenedor.innerHTML = `<p class="text-red-600 col-span-full text-center">Error al cargar los modelos</p>`;
  }
};

cargarModelos();

let carrito = JSON.parse(localStorage.getItem("carrito-motos")) || [];

const actualizarContador = () => {
  const contador = document.getElementById("carrito-contador");
  if (contador) contador.innerText = carrito.length;
};

if (contenedor) {
  contenedor.addEventListener("click", (e) => {
    const boton = e.target.closest(".btn-agregar");
    if (!boton) return;

    const nombre = boton.dataset.nombre;
    const precio = boton.dataset.precio;

    const moto = { nombre, precio };

    carrito.push(moto);
    localStorage.setItem("carrito-motos", JSON.stringify(carrito));
    actualizarContador();
  });
}

actualizarContador();
