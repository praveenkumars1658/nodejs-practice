const express = require('express');

const { getallplanets } = require('./planets.controller');

const planetsRouter = express.Router();

planetsRouter.get('/', getallplanets);

module.exports = planetsRouter;
