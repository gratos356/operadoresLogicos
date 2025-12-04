// 4. Menú de opciones
// Un cajero automático presenta el siguiente menú:
// 1. Consultar saldo
// 2. Retirar dinero
// 3. Depositar dinero
// 4. Salir
// Crea un programa con switch que muestre la acción correspondiente según el número
// ingresado.

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();
console.log("1. Consultar saldo\n2. Retirar dinero\n3. Depositar dinero\n4. Salir");

let opc=parseInt(prompt("ingrese la opcion que desea realizar del (1..4) :"))

switch (opc) {
    case 1:
        console.log("consultando saldo");
        
        break;
        
    case 2:
        console.log("retirando dinero");
        
        break;
    case 3:
        console.log("depositando dinero");
        
        break;
    case 4:
        console.log("saliendo del sistema");
        
        break;

}