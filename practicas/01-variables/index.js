const nombreProducto = "Cuaderno";
const precio = 50;
const disponible = true;
let cantidad = 1;

const nombreEnPantalla = document.querySelector("#producto");
const precioEnPantalla = document.querySelector("#precio");
const cantidadEnPantalla = document.querySelector("#cantidad");
const totalEnPantalla = document.querySelector("#total");
const botonAgregar = document.querySelector("#agregar");

function actualizarResumen() {
  const total = precio * cantidad;
  cantidadEnPantalla.value = cantidad;
  totalEnPantalla.value = total;
}

function agregarProducto() {
  cantidad = cantidad + 1;
  actualizarResumen();
}

nombreEnPantalla.textContent = nombreProducto;
precioEnPantalla.value = precio;
botonAgregar.disabled = !disponible;
actualizarResumen();

botonAgregar.addEventListener("click", agregarProducto);
