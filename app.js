const express = require("express");
const app = express();
const sequelize = require("sequelize");
const itemRoutes = require('./routes/itemRoutes');
const port = 3000;
app.use(express.json());



app.listen (3000, () => {
    console.log('App rodando na porta 3000')
});