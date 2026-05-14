const nome = 'Marcos Renan';
const sobrenome = 'Gomes';
const idade = 31;
const peso = 90;
const alturaEmM = 1.80;
let imc = peso/(alturaEmM*alturaEmM);
let anoNascimento = 2026-idade;

console.log(nome, sobrenome, 'tem', idade, 'anos,', 'pesa', peso, 'KG,',
'\ntem', alturaEmM,'M de altura e seu IMC é de', imc);
console.log(nome, 'nasceu em', anoNascimento);

console.log(`nome: ${nome}\npeso:${peso}\nidade:${idade}`); //template strings