const prompt = require("prompt-sync")();

let Num1 = parseInt(prompt("Ingrese un número: ")); // Ej: 7 o 21
let Num2 = parseInt(prompt("Ingrese otro número: ")); // Ej: 21 o 7

if (Num1 % Num2 == 0){
    console.log(Num2+" Es divisor de "+Num1); // 7 es divisor de 21
} else if (Num2 % Num1 == 0){
    console.log(Num1+" Es divisor de "+Num2); // 7 es divisor de 21
} else{
    console.log("Ninguno es divisor") // Ninguno es divisor
}