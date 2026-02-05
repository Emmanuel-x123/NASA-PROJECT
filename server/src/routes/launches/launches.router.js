const express = require('express');
const { HttpGetAllLaunches, HttpAddNewLaunch, HttpAbortLaunch } = require('./launches.controller');

const launchesRouter = express.Router();

launchesRouter.get('/', HttpGetAllLaunches);
launchesRouter.post('/', HttpAddNewLaunch);
launchesRouter.delete('/:id', HttpAbortLaunch);

module.exports = launchesRouter;