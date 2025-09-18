const express = require("express");
const app = express();
const PORT = 3000;

app.get('/ano/:ano', async (req, res) => {
    const ano = Number(req.params.ano);
    const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0);

    if (bissexto) {
        res.send(`O ano ${ano} é bissexto.`);
    } else {
        res.send(`O ano ${ano} não é bissexto.`);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
