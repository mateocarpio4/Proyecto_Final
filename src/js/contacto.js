import '../css/style.css'
import 'flowbite'

let carrito = JSON.parse(localStorage.getItem("carrito-motos")) || [];

const actualizarContador = () => {
  const contador = document.getElementById("carrito-contador");
  if (contador) contador.innerText = carrito.length;
};

//Seleccionar todos los input y asignarlos a constantes
const nombre = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const formulario = document.getElementById("formulario");

//expresiones regulares para la validacion
const patrones ={
    usuario: /^[a-zA-ZÀ-ÿ\s]{3,16}$/, // Letras y espacios (3-16 caracteres)
    correo: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/, // Formato email
    clave: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, // Mínimo 8 caracteres, 1 letra y 1 número
};

//funcion para habilitar el mensaje de error
const mostrarError =(input, idError)=>{
    const mensaje = document.getElementById(idError);

    //Si el mensaje existe le quitamos la clase hidden para que sea visible
    if(mensaje) mensaje.classList.remove("hidden");
    input.classList.add("border-red-500");
    input.classList.remove("border-slate-700");
};

//funcion eliminar error
const eliminarError = (input, idError)=>{
    const mensaje = document.getElementById(idError);

    if(mensaje) mensaje.classList.add("hidden");
    input.classList.remove("border-red-500");
    input.classList.remove("border-green-500");
};

//Manejar el evento principal que es la validacion
formulario.addEventListener("submit", (e)=>{
    e.preventDefault();//Evita que la pagina se actualize
    let formularioValido=true;

    //Validacion del nombre
    if(!patrones.usuario.test(nombre.value)){
        mostrarError(nombre, "error-username");
        formularioValido=false;
    }else{
        eliminarError(nombre, "error-username");
    }
    //Validacion de email
    if(!patrones.correo.test(email.value)){
        mostrarError(email, "error-email");
        formularioValido=false;
    }else{
        eliminarError(email, "error-email");
    }
    //Validacion de contraseña
    if(!patrones.clave.test(password.value)){
        mostrarError(password, "error-password");
        formularioValido=false;
    }else{
        eliminarError(password, "error-password");
    }
    //Validacion de contraseña
    if(password.value!==confirmPassword.value || confirmPassword.value===""){
        mostrarError(confirmPassword, "error-confirmPassword");
        formularioValido=false;
    }else{
        eliminarError(confirmPassword, "error-confirmPassword");
    }
    if(formularioValido){
        alert("Registro exitoso! :)");
        //limpiar los inputs
        formulario.reset();
    }
});

