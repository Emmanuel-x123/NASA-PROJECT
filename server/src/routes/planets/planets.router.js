const express = require('express');

const planetsRouter = express.Router();

const { HttpGetAllPlanets } = require('./planets.controller');

planetsRouter.get('/', HttpGetAllPlanets);

module.exports = planetsRouter;