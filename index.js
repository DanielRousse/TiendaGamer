import { calcularEnvio } from './envios.js';
import { calcularDescuento } from './descuentos.js';
import { esVIP } from './vip.js';

let nombre = prompt("Ingrese el nombre del cliente:");
let cantidad = parseInt(prompt("Ingrese la cantidad de productos:"));
let total = parseFloat(prompt("Ingrese el monto total:"));

console.log(`Hola ${nombre}`);

let envio = calcularEnvio(cantidad);
console.log(envio);

let descuento = calcularDescuento(total);
if (typeof descuento === 'number') {
  console.log(`Tienes un descuento del ${descuento * 100}%`);
  let nuevoTotal = total - (total * descuento);
  console.log(`Nuevo total: $${nuevoTotal.toFixed(2)} USD`);
} else {
  console.log(descuento);
  console.log(`Nuevo total: $${total.toFixed(2)} USD`);
}

if (esVIP(cantidad, total)) {
  console.log("¡Eres un cliente VIP!");
}
