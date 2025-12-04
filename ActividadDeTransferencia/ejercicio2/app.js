// 2. Calcular precio de entradas al cine
// Un cine aplica las siguientes reglas:
// • Si el cliente tiene menos de 12 años, el valor de la entrada es 5000.
// • Si tiene entre 12 y 18 años, el valor es 8000.
// • Si es mayor de 18, el valor es 10000.
// • Si el cliente es estudiante (condición adicional), se le aplica un descuento del 20%
// al valor de la entrada.

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();

let edad=parseInt(prompt("ingrese su edad :"))

if (edad<12) {
    console.log("el valor de la voleta es 5.000");
    
}else if (edad>=12 && edad<=18) {
    console.log("el valor de la voleta es 8.000");
    
}else if (edad>18) {
    console.log("el valor de la voleta es de 10.000");
    
}
let estudiante=prompt("es o no es estudiante :")
if (estudiante==="si") {
    console.log("se le aplica un descuento del 20% al valor de la voleta");
    
}