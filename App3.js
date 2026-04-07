/* const r = require('readline-sync');

let somaDowhile = 0;
let contadorDowhile = 1;

do {
    let nota = parseFloat(r.question(`nota de numero ${contadorDowhile}: `));
    somaDowhile += nota;
    contadorDowhile++;

}while(contadorDowhile <= 5);

let mediaDowhile = somaDowhile / 5;
console.log("A média das nota/* s é de: " + mediaDowhile.toFixed(2)); */
/*#################################################################################################
//ATIVIDADE PASSADA PELO PROF/* ESSOR, PARA PRATICAR O USO DO WHILE E DO DOWHILE, PARA CALCULAR A MÉDIA DE 4 NOTAS,*/
const r = require('readline-sync');

let soma = 0;
let contador = 1;

while (contador <= 4) {
 
    if(nota < 0 || nota > 10) {
        console.log("Nota inválida. Digite uma nota de (0 a 10 ).");
    }

    let nota = parseFloat(r.question(`Bimestre ${contador}: `));
    soma += nota;
    contador++;
    
}

let mediatotal = soma / 4;
console.log("A média das notas é de: " + mediatotal.toFixed(2));