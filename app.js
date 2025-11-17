alert("Bem vindo ao jogo do número secreto!!!");
let numeroMaximo = 5000
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
let tent;
console.log(numeroSecreto);
let tentativas = 1;

while (tent != numeroSecreto) {
    // Chute
    let tent = prompt(`Escolha um número entre 1 e ${numeroMaximo}`);
    // Se chute for igual a número secreto
    if (numeroSecreto == tent){
        break
    // Se errar o número secreto
    } else {
        // Se o número secreto for maior que a tentativa
        if (numeroSecreto < tent) {
            alert(`O número secreto é menor que ${tent}`);
        // Se o número secreto for menor que a tentativa
        } else {
            alert(`O número secreto é maior que ${tent}`);
        }
        tentativas++;
    };
};
// Operador ternário
palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa"
// alert final
alert(`Isso aí! Você acertou o número secreto (${numeroSecreto}) em ${tentativas} ${palavraTentativa}`);
