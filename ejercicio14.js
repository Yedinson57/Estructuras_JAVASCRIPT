const prompt = require("prompt-sync")();

let num = parseInt(prompt("Ingrese un número entero: "));

// Caso 1: negativo o mayor o igual a 30
if (num < 0 || num >= 30) {

    console.log("El número es negativo o mayor o igual a 30");

} else if (num == 0) {

    console.log("cero");

} else if (num == 1) {

    console.log("unidad");

} else {

    // Verificar si es potencia de 2
    if (num > 0 && (num & (num - 1)) == 0) {
        console.log("Es potencia de 2");
    } else {

        // Verificar si es primo
        let esPrimo = true;

        for (let i = 2; i < num; i++) {
            if (num % i == 0) {
                esPrimo = false;
                break;
            }
        }

        if (esPrimo) {
            console.log("Es número primo");
        } else {
            console.log("Es número compuesto");
        }
    }
}
