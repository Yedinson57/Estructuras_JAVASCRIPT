const prompt = require("prompt-sync")();

let Angulo = parseFloat(prompt("Ingrese un ángulo: ")); 

if (Angulo < 90){
    console.log("El angulo es Agudo"); // 45 = El angulo es agudo
} else if (Angulo > 90){
    console.log("El angulo es obtuso"); // 120 = El angulo es obtuso
} else{
    console.log("El ángulo es recto"); // 90 = El angulo es recto
}