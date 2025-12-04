// 5. Sistema de calificaciones con condiciones lógicas
// Un estudiante aprueba una materia si:
// • Su nota final es mayor o igual a 60 y
// • Su asistencia es mayor o igual al 80%.
// Si no cumple ambas condiciones, debe mostrar "Reprobado".

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();

let notaFinal=parseInt(prompt("Ingrese su nota final :"));
let asistencia=parseInt(prompt("Ingrese su % de asistencia :"));

if (notaFinal>=60 && asistencia>=80) {
    console.log("El estudiante Aprobo");
    
}else{
    console.log("El estudiante Reprobo");
    
}