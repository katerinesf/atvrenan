const prompt = require("prompt-sync")();
module.exports = function () {
    let negativos = 0;
    for (let i = 1; i <= 10; i++) {
        const num = Number(prompt(`Digite o número ${i}: `));
        if (num < 0) {
            negativos++;
        }
    }
    console.log(`Foram digitados ${negativos} números negativos.`);
};