var nombre = prompt("Escriba su nombre:");
var apellido = prompt("Escriba su apellido:");

var nombreSinEspacios = nombre.split(" ").join("");
var apellidoSinEspacios = apellido.split(" ").join("");

var inicialNombre = nombreSinEspacios.charAt(0);

var tresLetrasApellido = apellidoSinEspacios.slice(0, 3);

var inicialMinuscula = inicialNombre.toLowerCase();
var apellidoMinuscula = tresLetrasApellido.toLowerCase();

var numeroAleatorio = Math.random() * 90;
var numeroRedondeado = Math.floor(numeroAleatorio);
var numeroDosDigitos = numeroRedondeado + 10;

var nombreUsuario = inicialMinuscula + apellidoMinuscula + numeroDosDigitos;

console.log("Su nuevo nombre de usuario es: " + nombreUsuario);
