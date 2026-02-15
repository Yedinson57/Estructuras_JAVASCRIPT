const prompt = require("prompt-sync")();

let Num1 = parseFloat(prompt("Digite el primer número: ")); // Ej: 21
let Num2 = parseFloat(prompt("Digite el segundo número: ")); //Ej: 7
let Codigo = parseFloat(prompt("Seleccione un codigo (1(suma), 2(Multiplicación), 3(División)): ")); // Codigo

switch(Codigo){
    case (1):
        let ResultadoSuma = Num1 + Num2;
        console.log("El resultado de la suma es: "+ResultadoSuma); // Ej: 21 + 7 = 28
        break;
    case (2):
        let ResultadoMulti = Num1 * Num2;
        console.log("El resultado de la Multiplicación es: "+ResultadoMulti); // Ej: 21 * 7 = 147
        break;
    case (3):
        let ResultadoDivi = Num1 / Num2;
        console.log("El resultado de la División es: "+ResultadoDivi); // Ej: // 21 / 7 = 3
        break;
    default:
        console.log("No es un codigo disponible"); // + o - = No es un código disponible
}