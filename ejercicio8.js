const prompt = require("prompt-sync")();

let DIA = parseInt(prompt("Ingrese un número del 1 al 7: "));

switch (DIA){
    case (1):
        console.log("Lunes"); // 1 = Lunes
        break;
    case (2):
        console.log("Martes"); // 2 = Martes
        break;
    case (3):
        console.log("Miercoles"); // 3 = Miercoles
        break;
    case (4):
        console.log("Jueves"); // 4 = Jueves
        break;
    case (5):
        console.log("Vieres"); // 5 = Viernes
        break;
    case (6):
        console.log("Sábado"); // 6 = Sábado
        break;
    case (7):
        console.log("Domingo"); // 7 = Domingo
        break;
    default:
        console.log("Número inválido"); // Número inválido
}