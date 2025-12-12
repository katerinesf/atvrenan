// OPÇÃO 2 - Calculadora
if (opcaoEscolhida === 2) {

    let n1 = Number(prompt("Digite o primeiro número:"));

    let n2 = Number(prompt("Digite o segundo número:"));

    let operacao;

    do {

        operacao = prompt("Digite a operação (+, -, *, /):");

    } while (

        operacao !== "+" &&

        operacao !== "-" &&

        operacao !== "*" &&

        operacao !== "/"

    );

    let resultado;

    if (operacao === "+") resultado = n1 + n2;

    else if (operacao === "-") resultado = n1 - n2;

    else if (operacao === "*") resultado = n1 * n2;

    else if (operacao === "/") resultado = n1 / n2;

    alert("Resultado: " + resultado);

}
