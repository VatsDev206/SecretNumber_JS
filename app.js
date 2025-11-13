alert("Bem vindo ao jogo do número secreto!!!");
let numeroSecreto = 27;
let tent = prompt("Escolha um número entre 1 e 100");
console.log(numeroSecreto);

// Se chute for igual a número secreto
if (numeroSecreto === tent){
    alert(`Isso aí! Você acertou o número secreto (${numeroSecreto})`);
} else {
    alert("Você errou!!!");
};
