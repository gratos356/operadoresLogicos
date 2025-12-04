// 1. Acceso a un sistema
// Un sistema debe permitir el acceso a un usuario si cumple estas condiciones:
// • El nombre de usuario es "admin".
// • La contraseña es "1234".
// Si no cumple las dos condiciones, debe mostrar "Acceso denegado".

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();

let nombreUsuario=prompt("ingrese su nombre de usuario :");

if (nombreUsuario==="admin") {
    let contraseña=parseInt(prompt("ingrese la contraseña :"));
    if (contraseña===1234) {
        console.log("logeo completado");
        
    } else{
        console.log("Acceso denegado");
        
    }
}else{
    console.log("Usuario no registrado");
    
}