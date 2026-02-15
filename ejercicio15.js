const prompt = require("prompt-sync")();

let caracter = prompt("Ingrese un carácter: ");

switch (true) {

    case /[a-zA-Z]/.test(caracter):
        console.log("Es un carácter alfabético"); // si el digitado es un caracter alfabetico
        break;

    case /[0-9]/.test(caracter):
        console.log("Es un dígito"); // si el digitado es un digito
        break;

    case /[.,;:!?]/.test(caracter):
        console.log("Es un carácter de puntuación"); // si el digitado es un signo de puntuación
        break;

    default:
        console.log("Es un carácter especial"); // si el digitado es algún carácter especial
}
