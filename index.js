"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var tareas_1 = require("./models/tareas");
var promptSync = require("prompt-sync");
var prompt = promptSync();
/*
const nombre = prompt('Por favor, ingresa tu nombre: ');
const edad = prompt('Ingresa tu edad: ');
ts-node index.ts
npx tsx index.ts
*/
var continuar = true;
while (continuar) {
    console.log("Menu de Tareas");
    console.log("1.Mostrar Tareas");
    console.log("2.Agregar Tarea");
    console.log("3.Buscar una tarea");
    console.log("4.Elimina una tarea");
    console.log("5.Salir");
    var opcion = prompt("Ingrese una opcion: ").toLocaleLowerCase();
    switch (opcion) {
        case "1":
        case "mostrar tareas":
        case "1.mostrar tareas":
            (0, tareas_1.menuVerTareas)();
            break;
        case "2":
            (0, tareas_1.menuAgregarTarea)();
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
}
