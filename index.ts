import { Tarea, agregarTarea, menuAgregarTarea, menuVerTareas } from "./models/tareas";
import promptSync = require('prompt-sync');
const prompt = promptSync();

/*
const nombre = prompt('Por favor, ingresa tu nombre: ');
const edad = prompt('Ingresa tu edad: ');
ts-node index.ts
npx tsx index.ts
*/





let opcion : string = prompt("Ingrese una opcion: ").toLocaleLowerCase();

switch(opcion){
    case "1":
    case "mostrar tareas": 
    case "1.mostrar tareas":
        menuVerTareas();
        break;
    case "2":
        menuAgregarTarea();
        break;
    case "3": 
        console.log("Estoy buscando una tarea");
        break;
    case "4":
        console.log("Estoy eliminando una tarea");
        break;
    case "5":
        console.log("Estoy saliendo del menu");
        break;
}
