const http = require("http");
const morgan = require("morgan");
const porta = 3001;
const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Selecione um Estado");
});

app.get("/ac", (req, res) => {
    res.send("A Capital do Acre é: Rio Branco");
});

app.get("/ap", (req, res) => {
    res.send("A Capital do Amapá é: Macapá");
});

app.get("/am", (req, res) => {
    res.send("A Capital do Amazonas é: Manaus");
});

app.get("/pa", (req, res) => {
    res.send("A Capital do Pará é: Belém");
});

app.get("/ro", (req, res) => {
    res.send("A Capital de Rondônia é: Porto Velho");
});

app.get("/rr", (req, res) => {
    res.send("A Capital de Roraima é: Boa Vista");
});

app.get("/to", (req, res) => {
    res.send("A Capital de Tocantins é: Palmas");
});

app.get("/al", (req, res) => {
    res.send("A Capital de Alágoas é: Maceió");
});

app.get("/ba", (req, res) => {
    res.send("A Capital da Bahia é: Salvador");
});

app.get("/ce", (req, res) => {
    res.send("A Capital do Ceará é: Fortaleza");
});

app.get("/ma", (req, res) => {
    res.send("A Capital do Maranhão é: São Luiz");
});

app.get("/pb", (req, res) => {
    res.send("A Capital da Paraíba é: João Pessoa");
});

app.get("/pe", (req, res) => {
    res.send("A Capital do Pernambuco é: Recife");
});

app.get("/pi", (req, res) => {
    res.send("A Capital do Piauí é: Teresina");
});

app.get("/rn", (req, res) => {
    res.send("A Capital do Rio Grande do Norte é: Natal");
});

app.get("/se", (req, res) => {
    res.send("A Capital de Sergipe é: Aracaju");
});

app.get("/df", (req, res) => {
    res.send("A Capital do Distrito Federal é: Brasília");
});

app.get("/go", (req, res) => {
    res.send("A Capital de Goiás é: Goiânia");
});

app.get("/mt", (req, res) => {
    res.send("A Capital do Mato Grosso é: Cuiabá");
});

app.get("/ms", (req, res) => {
    res.send("A Capital do Mato Grosso do Sul é: Campo Grande");
});

app.get("/es", (req, res) => {
    res.send("A Capital do Espírito Santo é: Vitória");
});

app.get("/mg", (req, res) => {
    res.send("A Capital de Minas Gerais é: Belo Horizonte");
});

app.get("/rj", (req, res) => {
    res.send("A Capital do Rio de Janeiro é: Rio de Janeiro");
});

app.get("/sp", (req, res) => {
    res.send("A Capital de São Paulo é: São Paulo");
});

app.get("/pr", (req, res) => {
    res.send("A Capital do Paraná é: Curitiba");
});

app.get("/sc", (req, res) => {
    res.send("A Capital de Santa Catarina é: Florianópolis");
});

app.get("/rs", (req, res) => {
    res.send("A Capital do Rio Grande do Sul é: Porto Alegre");
});

app.use((req, res) => {
    res.status(404).send("Rota não encontrada!");
});

app.listen(porta, () =>{
    console.log("Servidor rodando");
    console.log("Endereço: http://localhost:" + porta);
});