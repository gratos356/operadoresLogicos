// 3. Clasificación de números
// Crea un programa que pida un número entero y muestre:
// • "Número positivo" si el número es mayor que 0.
// • "Número negativo" si es menor que 0.
// • "Cero" si es igual a 0.

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();

let numero=parseInt(prompt("ingrese un numero :"));

if (numero>0) {
    console.log("el numero es positivo");
    
}else if (numero===0) {
    console.log("el numero es cero");
    
} else if (numero<0) {
    console.log("el numero es negativo");
    
}
