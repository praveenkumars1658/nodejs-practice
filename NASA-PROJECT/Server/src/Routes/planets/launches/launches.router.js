const express = require('express');

const {
  getalllaunches,
  addnewlaunch,
  httpAbortLaunch,
} = require('./launches.controller');

const launchesRouter = express.Router();

launchesRouter.get('/', getalllaunches);
launchesRouter.post('/', addnewlaunch);
launchesRouter.delete('/:id', httpAbortLaunch);
module.exports = launchesRouter;
