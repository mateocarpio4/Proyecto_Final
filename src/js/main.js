import '../css/style.css'
import 'flowbite'

let carrito = JSON.parse(localStorage.getItem("carrito-motos")) || [];

const actualizarContador = () => {
  const contador = document.getElementById("carrito-contador");
  if (contador) contador.innerText = carrito.length;
};

document.addEventListener('DOMContentLoaded', () => {
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');
            const icon = header.querySelector('svg');

            // Cierra los demás acordeones para mantener orden
            document.querySelectorAll('.accordion-content').forEach(other => {
                if (other !== content) {
                    other.style.maxHeight = null;
                    other.parentElement.querySelector('svg').classList.remove('rotate-180');
                }
            });

            // Abre o cierra el actual
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                icon.classList.remove('rotate-180');
            } else {
                //scrollHeight calcula el tamaño del contenido dinámicamente
                content.style.maxHeight = content.scrollHeight + "px";
                icon.classList.add('rotate-180');
            }
        });
    });
});

/* MODALES */
    const modalOpenButtons = document.querySelectorAll("[data-modal-toggle]");
    const modalCloseButtons = document.querySelectorAll("[data-modal-close]");

    modalOpenButtons.forEach(button => {
    button.addEventListener("click", () => {
        const modalId = button.getAttribute("data-modal-target");
        const modal = document.getElementById(modalId);

        if (modal) {
        modal.classList.remove("hidden");
        }
    });
    });

    modalCloseButtons.forEach(button => {
    button.addEventListener("click", () => {
        const modalId = button.getAttribute("data-modal-close");
        const modal = document.getElementById(modalId);

        if (modal) {
        modal.classList.add("hidden");
        }
    });
    });

