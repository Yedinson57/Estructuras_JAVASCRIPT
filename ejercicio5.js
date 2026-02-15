const prompt = require("prompt-sync")();

let Dia = parseInt(prompt("Digite el número de día actual: "));
let Mes = parseInt(prompt("Digite el número de mes actual: "));
let Año = parseInt(prompt("Digite el año actual: "));

Dia = Dia + 1;

if (Dia > 30) {
    Dia = 1;
    Mes = Mes + 1;
}

if (Mes > 12) {
    Mes = 1;
    Año = Año + 1;
}

console.log("Fecha del día siguiente:");
console.log(Dia + "/" + Mes + "/" + Año); // Ej: 15/2/2025 -- 16/2/2025
