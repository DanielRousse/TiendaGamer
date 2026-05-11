export function calcularDescuento(total) {
  if (total < 200) {
    let falta = 200 - total;
    return `Faltan $${falta} USD para promoción`;
  } else if (total >= 200 && total <= 500) {
    return 0.05;
  } else {
    return 0.12;
  }
}
