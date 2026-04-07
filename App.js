//do while
//para acomentar varias linhas 
const r = require('readline-sync'); 

let nota;

do {
    nota = parseFloat(r.question("Olá Rorigo Digite uma nota de (0 a 10): "));

    if(nota < 0 || nota > 10) {
        console.log("Nota inválida. Digite uma (0 a 10 ).");
    }
    
}while(nota < 0 || nota > 10);

console.log("Nota válida: " + nota);

