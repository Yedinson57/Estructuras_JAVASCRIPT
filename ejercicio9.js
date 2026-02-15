const prompt = require("prompt-sync")();

let Num1 = parseInt(prompt("Ingrese un número: ")); // Ej: 5
let Num2 = parseInt(prompt("Ingrese otro número: ")); // Ej: 3

if (Num1 > Num2){
    console.log("El primer número es el mayor"); // El primer numero es mayor
} else if (Num2 > Num1){
    console.log("El primer número es el más pequeño"); // El primer número es el más pequeño
} else{
    console.log("Ambos números son iguales"); // Ambos números son iguales
}
