//média como while
const r = require('readline-sync');

//variáveis
let soma = 0;
let contador = 1;

//contador para controlar o número de notas
while(contador <= 4) {
    //solicita a nota ao usuário
    let nota = parseFloat(r.question(`nota ${contador}: `));
    //realiza o calculo da soma das notas, 4 notas
    soma += nota;
    //incrementa o contador para a próxima nota
    contador++;
}
//define a média a soma das 4 notas dividido por 4, para obter a média
let media = soma / 4;
//printa a média e usa to fixed para limitar a 2 casas decimais
console.log("A média é: " + media.toFixed(2));