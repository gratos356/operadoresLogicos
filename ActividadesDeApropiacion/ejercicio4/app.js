// Un programa debe clasificar la velocidad de un vehículo:
// • Si la velocidad es menor a 30 → “Muy lento”
// • Entre 30 y 60 → “Velocidad moderada”
// • Entre 61 y 100 → “Rápido”
// • Mayor a 100 → “Muy rápido”

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();

let velosidad=parseInt(prompt("ingrese la velosidad del vehiculo "));

if (velosidad<30){
    console.log("Muy Lento");
    
}else if (velosidad>=30 && velosidad<=60) {
    console.log("Velosidad Moderada");
    
}else if (velosidad>=61 && velosidad <=100) {
    console.log("Rapido");
    
}else if (velosidad>100) {
    console.log("Muy Rapido");
    
}