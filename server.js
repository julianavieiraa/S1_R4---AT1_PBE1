const express = require("express");
const app = express();
const PORT = 3001;

function somar(a, b) {
    return a + b;
}

function subtrair(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}
function dividir(a, b) {
    if (b === 0) {
        throw new Error("Erro, divisão por 0!!!!!!.");
    }
    return a / b;

}
app.get('/calculadora', (req, res) => {
    const { operacao, numUm, numDois } = req.query;
    let resultado;

    try {
        if (operacao === "soma") {
            resultado = somar(Number(numUm), Number(numDois));
        } else if (operacao === "subtracao") {
            resultado = subtrair(Number(numUm), Number(numDois));
        } else if (operacao === "multiplicacao") {
            resultado = multiplicar(Number(numUm), Number(numDois));
        } else if (operacao === "divisao") {
            resultado = dividir(Number(numUm), Number(numDois));
        } else {
            return res.status(400).send("erro, escolha apenas as operações apresentadas!");
        }
        res.send(`Resultado: ${resultado}`);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando${PORT}`);
});
