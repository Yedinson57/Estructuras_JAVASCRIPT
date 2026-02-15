const prompt = require("prompt-sync")();

let cantidad = parseInt(prompt("¿Cuántos alumnos hay? "));

let menos40 = 0;
let entre40y50 = 0;
let entre50y60 = 0;
let mayorIgual60 = 0;

for (let i = 1; i <= cantidad; i++) {

    let peso = parseFloat(prompt("Ingrese el peso del alumno " + i + ": "));

    if (peso < 40) {
        menos40++;
    } else if (peso >= 40 && peso <= 50) {
        entre40y50++;
    } else if (peso > 50 && peso < 60) {
        entre50y60++;
    } else {
        mayorIgual60++;
    }
}

console.log("Resultados:"); // Resultados:
console.log("Menos de 40 kg: " + menos40); // Ej: Menos de 40 kg: 7
console.log("Entre 40 y 50 kg: " + entre40y50); // Ej: Entre 40 y 50 kg: 6
console.log("Más de 50 y menos de 60 kg: " + entre50y60); // Ej: Entre 50 y 60 kg: 8
console.log("Mayor o igual a 60 kg: " + mayorIgual60); // Ej: Mayor o igual a 60 kg: 4
