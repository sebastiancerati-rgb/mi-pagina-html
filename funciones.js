// script.js
function mostrarSeccion(id) {
document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
document.getElementById(id).classList.add('active');
}


function login() {
const email = document.getElementById('email').value;
const pass = document.getElementById('password').value;
const msg = document.getElementById('loginMsg');


if (email && pass) {
msg.textContent = 'Acceso correcto';
msg.style.color = 'green';
setTimeout(() => mostrarSeccion('inicio'), 800);
} else {
msg.textContent = 'Completa los campos';
msg.style.color = 'red';
}
}


function enviarFormulario(e) {
e.preventDefault();
alert('Mensaje enviado');
}


function mostrarUbicacion() {
document.getElementById('ubicacion').textContent = 'Av. Principal #123, Centro';
}