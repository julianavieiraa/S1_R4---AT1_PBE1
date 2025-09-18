const express = require("express");
const app = express();
const PORT = 3000;


app.get('/imc', (req, res) => {
    try {
        const peso = Number(req.query.peso);
        const altura = Number(req.query.altura);

        const imc = peso / (altura * altura);
        let classificacao;

        if (imc < 18.5) {
            classificacao = "baixo peso";
        } else if (imc < 25) {
            classificacao = "peso normal";
        } else if (imc < 30) {
            classificacao = "sobrepeso";
        } else {
            classificacao = "obesidade";
        }

        res.send(`O é IMC: ${imc.toFixed(2)} - ${classificacao}`);

    } catch (error) {
        console.log(error);
        res.status(500).json({ errorMessage: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
