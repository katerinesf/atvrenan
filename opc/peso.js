const prompt = require("prompt-sync")();
module.exports = function () {
    let soma = 0;
    for (let i = 1; i <= 5; i++) {
        const peso = Number(prompt(`Digite o peso da pessoa ${i}: `));
        soma += peso;
    }
    const media = soma / 5;
    console.log(`A média dos pesos é: ${media}`);
};