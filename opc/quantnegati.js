if (opcaoEscolhida === 3) {
    let negativos = 0;
    for (let i = 1; i <= 10; i++) {
        let num = Number(prompt("Digite o número " + i + ":"));
        if (num < 0) negativos++;
    }
    alert("Foram digitados " + negativos + " números negativos.");
}