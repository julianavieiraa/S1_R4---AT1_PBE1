const express = require("express");
const app = express();
const PORT = 3000;
const fs = require('fs/promises');
app.use(express.json());

async function somarNumeros(numUm, numDois) {
    try {
        let resultado = Number(numUm) + Number(numDois);
        return resultado;
    } catch (error) {
        throw new Error(`Erro ao somar os números: ${error.message}`);
    }
}

app.get('/soma/:numUm/:numDois', async (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const soma = await somarNumeros(numUm, numDois);
        res.send(`Resultado da soma: ${soma}`);

    } catch (error) {
        console.log(error);
        res.status(500).json({ errorMessage: error.message });
    }
});

// Subtraçao -----------------------------
async function subtrairNumeros(numUm, numDois) {
    try {
        let resultado = Number(numUm) - (numDois);
        return resultado;
    } catch (error) {
        throw new Error(`Erro ao subtrair os números: ${error.message}`);
    }
}

app.get('/subtracao/:numUm/:numDois', async (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const subtracao = await subtrairNumeros(numUm, numDois);
        res.send(`Resultado da subtração: ${subtracao}`);
    } catch (error) {
        console.log(error);
        res.status(500).json({ errorMessage: error.message });
    }

});


// Multiplicação----------------------------
async function mltiplicarNumeros(numUm, numDois) {
    try {
        let resultado = Number(numUm) * Number(numDois);
        return resultado;
    } catch (error) {
        throw new Error(`Erro ao multiplicar os números: ${error.message}`);
    }
}

app.get('/multiplicacao/:numUm/:numDois', async (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const multiplicacao = await multiplicarNumeros(numUm, numDois);
        res.send(`Resultado da subtração: ${multiplicacao}`);
    } catch (error) {
        console.log(error);
        res.status(500).json({ errorMessage: error.message });
    }
});

async function dividirNumeros(numUm, numDois) {
    try {
        let resultado = Number(numUm) / Number(numDois);
        return resultado;
    } catch (error) {
        throw new Error(`Erro ao somar os números: ${error.message}`);
    }
}

app.get('/divisao/:numUm/:numDois', async (req, res) => {
try {
        const { numUm, numDois } = req.params;
    if (Number(numDois) === 0) {
        return res.status(400).send("Erro, divisão por zero!!!!!!");
    }
    const divisao = await dividirNumeros(numUm,numDois);
    res.send(`Resultado da divisão: ${divisao}`);
} catch (error) {
            console.log(error);
        res.status(500).json({ errorMessage: error.message });
}
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});






