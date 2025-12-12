let opcao;
do {
    opcao = Number(prompt(
        "Escolha uma opção:\n" +
        "1 - Média de pesos\n" +
        "2 - Calculadora\n" +
        "3 - Contar números negativos\n" +
        "4 - Extra\n" +
        "Digite uma opção válida:"
    ));
} while (opcao < 1 || opcao > 4);

if (opcao === 1) {
    opcao1();
}
else if (opcao === 2) {
    opcao2();
}
else if (opcao === 3) {
    opcao3();
}
else if (opcao === 4) {
    opcao4();
}