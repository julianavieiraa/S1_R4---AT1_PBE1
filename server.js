const express = require("express");
const app = express();
const PORT = 3000;

app.get('/saudacao/:nome', (req, res) => {
    let saudacao;
    try {
        const {nome} = req.params;
        const {hora} = req.query;
        let horaNum = Number(hora);
        if (horaNum > 0 && horaNum <= 11) {
            saudacao = "Bom dia";
        } else if (horaNum = 12 && horaNum <= 17) {
            saudacao = "Boa tarde";
        } else {
            saudacao = "Boa noite";
        }

        res.send(`${saudacao}, ${nome}!`);

    } catch (error) {
        console.log(error);
        res.status(500).json({ errorMessage: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
}); 