const express = require('express');

const planetsRouter = require('./palnets.router');
const launchesRouter = require('../planets/launches/launches.router');
const api = express.Router();

api.use('/planets', planetsRouter);
api.use('/launches', launchesRouter);

module.exports = api;
