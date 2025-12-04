// 3. Condicional simple
// Crea un programa que pregunte la temperatura de una ciudad y muestre:
// • “Hace calor” si la temperatura es mayor o igual a 30.
// • “Clima agradable” en caso contrario.

import terminal from "prompt-sync";

const prompt=terminal();

let temperatura=parseInt(prompt("ingrese la temperatura en celcius :"));

if (temperatura>=30) {
    console.log("hace calor");
}else{
    console.log("temperatura agradable");
}
