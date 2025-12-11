const prompt = require("prompt-sync")();
module.exports = function () {
    const n1 = Number(prompt("Digite o primeiro número: "));
    const n2 = Number(prompt("Digite o segundo número: "));
    const op = prompt("Digite a operação (+, -, *, /): ");
    let resultado;
    switch (op) {
        case "+":
            resultado = n1 + n2;
            break;
        case "-":
            resultado = n1 - n2;
            break;
        case "*":
            resultado = n1 * n2;
            break;
        case "/":
            resultado = n1 / n2;
            break;
        default:
            console.log("Operação inválida!");
            return;
    }
    console.log(`Resultado: ${resultado}`);
};