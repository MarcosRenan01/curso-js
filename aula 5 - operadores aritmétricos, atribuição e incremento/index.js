 /*
 - Aritmétricos
 +, -, *, /
** (potenciação)
% (resto da divisão)
Precedência das contas. O padrão é: (), **, * / %, + e -
*/

const n1 = 5;
const n2 = 2;
const n3 = 10;

console.log((n1 + n2) * n3);

// incremento
let contador = 1;
contador++;// primeiro mostra o valor antigo, depois soma e mostra
++contador;// primeiro faz a conta e depois mostra
console.log(contador);

// atribuição
let cont = 2;
cont += 2;// cont = cont + 2 = 4
console.log(cont);
cont *= 2; // cont = cont * 2 = 8
console.log(cont);
cont **=2;// cont = cont ** 2 = 64
console.log(cont);

// Nan - Not a number
const num1 = 10;
const num2 = 'Renan';
console.log(num1 * num2);

//parseInt() parseFloat() Number() --> coverte string com número em number
