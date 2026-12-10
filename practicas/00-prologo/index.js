const contador = document.querySelector("#cantidad");
const botonAgregar = document.querySelector("#agregar");
const botonActivar = document.querySelector("#activar");

function sumarProducto() {
  // El contador entrega texto. Lo convertimos antes de hacer la suma.
  const cantidadActual = Number(contador.value);
  contador.value = cantidadActual + 1;
}

function activarCarrito() {
  // El primer clic en Agregar deja el contador en cero hasta activar esta acción.
  botonAgregar.addEventListener("click", sumarProducto);
  botonActivar.disabled = true;
}

botonActivar.addEventListener("click", activarCarrito, { once: true });
