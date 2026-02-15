const prompt = require("prompt-sync")();

let distancia = parseFloat(prompt("Ingrese la distancia en km: "));
let dias = parseInt(prompt("Ingrese el número de días de estancia: "));

let precio = distancia * 2.5;

// Verificamos si aplica descuento
if (dias > 7 && distancia > 800) {
    precio = precio - (precio * 0.30);
}

console.log("El precio del billete es: " + precio + " euros"); // Ej: El precio del billete es: 62.5 euros
