const prompt = require("prompt-sync")();

let Num1 = parseInt(prompt("Digite el primer número: ")); // Ej: 21
let Num2 = parseInt(prompt("Digite el segundo número: ")); // Ej 7
let seleccionOp = prompt("Selecciona el operador que desea ejecutar (+, -, *, /, %): "); // Operador

switch(seleccionOp){
    case "+":
        let ResultadoSuma = Num1 + Num2;
        console.log("El resultado de la suma es: "+ResultadoSuma); // Ej: 21 + 7 = 28
        break;
    case "-":
        let ResultadoResta = Num1 - Num2;
        console.log("El resultado de la Resta es: "+ResultadoResta); // Ej: 21 - 7 = 14
        break;
    case "*":
        let ResultadoMulti = Num1 * Num2;
        console.log("El resultado de la Multiplicación es: "+ResultadoMulti); // Ej: 21 * 7 = 147
        break;
    case "/":
        let ResultadoDivi = Num1 / Num2;
            if (Num2 != 0) {
            console.log("El resultado de la División es: "+ResultadoDivi); // Ej: 21 / 7 = 3
            } else {
            console.log("No se puede dividir entre 0"); // No es posible dividir entre 0
            }
        break;
    case "%":
        let ResultadoMod = Num1 % Num2;
        console.log("El resultado del módulo es: "+ResultadoMod); // Ej: 21%7 = 1.47
        break;
    default:
        console.log("No es un operador"); // Ej: # o $ = No es un operador
}