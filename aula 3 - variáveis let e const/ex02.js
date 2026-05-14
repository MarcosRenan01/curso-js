/*let varA = 'A'; //B
let varB = 'B'; //C
let varC = 'C'; //A

console.log(varA, varB, varC);
varX = varA//guardei valor de A
varA = varB;
varB = varC;
varC = varX;

console.log(varA, varB, varC);*/

//Maneira mais moderna
let varA = 'A'; //B
let varB = 'B'; //C
let varC = 'C'; //A

[varA, varB, varC] = [varB, varC, varA];

console.log(varA,varB,varC);