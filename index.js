const prompt = require("prompt-sync")();
console.log("Escolha uma opção:");
console.log("1 - Média de pesos");
console.log("2 - Calculadora");
console.log("3 - Contar números negativos");
console.log("4 - Extra (após 20:00)");
const opcao = Number(prompt("Digite a opção: "));
switch (opcao) {
    case 1:
        require("./src/opcao1")();
        break;
    case 2:
        require("./src/opcao2")();
        break;
    case 3:
        require("./src/opcao3")();
        break;
    case 4:
        require("./src/opcao4")();
        break;
    default:
        console.log("Opção inválida!");
}