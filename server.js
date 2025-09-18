const express = require("express");
const app = express();
const PORT = 3000;

app.get('/operacao/:tipo', (req, res) => {
    const {tipo} = req.params;
    const {numUm, numDois} = req.query;
    let resultado;

    switch (tipo) {
        case "soma":
            resultado = Number(numUm) + Number(numDois);
            res.send(`Resultado da soma: ${resultado}`);
            return;

        case "subtracao":
            resultado = Number(numUm) - Number(numDois);
            res.send(`Resultado da subtração: ${resultado}`);
            return;

        case "multiplicacao":
            resultado = Number(numUm) * Number(numDois);
            res.send(`Resultado da multiplicação: ${resultado}`);
            return;

        case "divisao":
            if (numDois === 0) {
                return res.status(400).send("erroooooo, divisao por 0!!!!!");
            }
            resultado = Number(numUm) / Number(numDois);
            res.send(`Resultado da divisão: ${resultado}`);
            return;

        default:
            res.status(400).send("operação digitada inválidaaa!!!!");
            return;
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
