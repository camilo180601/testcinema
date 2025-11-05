require('dotenv').config();
const express = require('express');
const { sequelize } = require('../config/database');
const routes = require('./interfaces/http/routes');


const app = express();
app.use(express.json());


app.use('/', routes);


// init DB
sequelize.authenticate()
    .then(() => console.log('DB connected'))
    .catch((e) => console.error('DB error', e));

module.exports = app;