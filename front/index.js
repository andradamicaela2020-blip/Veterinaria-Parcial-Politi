const btnLogin = document.getElementById('btn-login');
const btnLogout = document.getElementById('btn-logout');
const btnAdmin = document.getElementById('btn-admin');
const token = localStorage.getItem('token');
const usuario = JSON.parse(localStorage.getItem('usuario')) || null;

if (btnLogin) {
    btnLogin.parentElement.style.display = token ? 'none' : 'block';
}

if (!token) {
    btnLogout.parentElement.style.display = 'none';
    btnAdmin.parentElement.style.display = 'none';
}

if (!usuario || usuario.rol !== 'Administrador') {
    btnAdmin.parentElement.style.display = 'none';
}

btnLogout.addEventListener('click', () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    window.location.href = 'index.html';
});

const btnCarrito = document.getElementById('btn-carrito');
const carritoSection = document.getElementById('carrito-section');
const carritoOverlay = document.getElementById('carrito-overlay');
const btnCerrarCarrito = document.getElementById('btn-cerrar-carrito');
const btnVaciarCarrito = document.getElementById('btn-vaciar-carrito');
const btnFinalizarCompra = document.getElementById('btn-finalizar-compra');

function abrirCarrito() {
    carritoSection.classList.add('abierto');
    carritoOverlay.classList.add('activo');
    document.body.style.overflow = 'hidden';
}

function cerrarCarrito() {
    carritoSection.classList.remove('abierto');
    carritoOverlay.classList.remove('activo');
    document.body.style.overflow = '';
}

if (btnCarrito && carritoSection) {
    btnCarrito.addEventListener('click', () => {
        carritoSection.classList.contains('abierto') ? cerrarCarrito() : abrirCarrito();
    });
}

if (btnCerrarCarrito) {
    btnCerrarCarrito.addEventListener('click', cerrarCarrito);
}

if (carritoOverlay) {
    carritoOverlay.addEventListener('click', cerrarCarrito);
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') cerrarCarrito();
});

if (btnVaciarCarrito) {
    btnVaciarCarrito.addEventListener('click', vaciarCarrito);
}

if (btnFinalizarCompra) {
    btnFinalizarCompra.addEventListener('click', finalizarCompra);
}
