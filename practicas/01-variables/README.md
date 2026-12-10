# 01 · Datos del carrito

1. Abre [index.html](index.html) en el navegador. Hay un cuaderno de 50 y la cantidad inicial es 1. Predice qué cambiará al pulsar **Agregar al carrito**. Comprueba el precio, la cantidad y el total después del clic.
2. Abre [index.js](index.js). Busca `const precio = 50` y `let cantidad = 1`. El precio conserva su valor en esta práctica. La cantidad se vuelve a asignar en cada clic.
3. Sigue esta línea: `cantidad = cantidad + 1`. Lee primero la derecha. Si la cantidad vale 1, la suma da 2. El lado izquierdo guarda ese nuevo valor. Después, `actualizarResumen` multiplica el precio por la cantidad.

**Prueba en la consola.** Predice qué devuelve `"5" + 5` y compáralo con `5 + 5`. Las comillas hacen que el primer cinco sea texto, por eso la primera expresión junta los dos valores y devuelve `"55"`.

**Reto.** Cambia el precio de 50 a 30 en el archivo. Antes de recargar, calcula el total que esperas ver después de dos clics en **Agregar al carrito**. Compruébalo y explica qué datos usaste.
