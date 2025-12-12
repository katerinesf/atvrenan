// OPÇÃO 1 - Média de pesos
if (opcaoEscolhida === 1) {

    let soma = 0;

    for (let i = 1; i <= 5; i++) {

        let peso = Number(prompt("Digite o peso da pessoa " + i + ":"));

        soma += peso;

    }

    let media = soma / 5;

    alert("A média dos pesos é: " + media);

}
