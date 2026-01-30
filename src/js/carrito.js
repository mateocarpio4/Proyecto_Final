import '../css/style.css';
import 'flowbite';

const lista = document.getElementById("lista-carrito");
const totalPago = document.getElementById("total-compra");
const botonLimpiar = document.getElementById("btn-limpiar");

let carrito = JSON.parse(localStorage.getItem("carrito-motos")) || [];

const actualizarContador = () => {
  const contador = document.getElementById("carrito-contador");
  if (contador) contador.innerText = carrito.length;
};

const mostrarCarrito = () => {
  if (!lista || !totalPago) return;

  lista.innerHTML = "";
  let total = 0;

  carrito.forEach((moto, index) => {
    total += parseFloat(moto.precio);

    lista.innerHTML += `
      <div class="flex justify-between items-center border-b border-slate-700 py-4">
        <p class="font-bold">${moto.nombre}</p>
        <div class="flex items-center gap-4">
          <span class="text-orange-600 font-bold">$${moto.precio}</span>
          <button data-index="${index}" class="btn-eliminar text-red-800 text-xs">Eliminar</button>
        </div>
      </div>
    `;
  });

  totalPago.innerText = `$${total.toFixed(2)}`;
  actualizarContador();
};

if (lista) {
  lista.addEventListener("click", (e) => {
    const boton = e.target.closest(".btn-eliminar");
    if (boton) {
      const index = parseInt(boton.dataset.index);
      carrito.splice(index, 1);
      localStorage.setItem("carrito-motos", JSON.stringify(carrito));
      mostrarCarrito();
    }
  });
}

if (botonLimpiar) {
  botonLimpiar.addEventListener("click", () => {
    carrito = [];
    localStorage.setItem("carrito-motos", JSON.stringify(carrito));
    mostrarCarrito();
  });
}

mostrarCarrito();
