const {
  launches,
  addnewlaunchtolist,
  getalllaunchesfromlist,
  abortlaunch,
  flightNumberexist,
  savelaunch,
} = require('../../../Models/lanches.model');

async function getalllaunches(req, res) {
  res.status(200).json(await getalllaunchesfromlist());
}

async function addnewlaunch(req, res) {
  const launch = req.body;
  if (
    !launch.mission ||
    !launch.launchDate ||
    !launch.target ||
    !launch.rocket
  ) {
    return res.status(400).json({
      message: 'Missing required launch property',
    });
  }

  const formatteddate = new Date(launch.launchDate);

  // formatteddate.toString() === 'Invalid Date';

  if (isNaN(formatteddate)) {
    return res.status(400).json({
      message: 'Invalid launch date',
    });
  }
  launch.launchDate = formatteddate;
  const newlaunch = await addnewlaunchtolist(launch);
  console.log(newlaunch);
  res.status(201).json(newlaunch);
}

async function httpAbortLaunch(req, res) {
  const flightNumber = req.params.id;
  const existornot = await flightNumberexist(Number(flightNumber));
  if (!existornot) {
    return res.status(400).json({
      message: 'flight no not exist ',
    });
  }
  const aborted = await abortlaunch(Number(flightNumber));
  if (!aborted) {
    return res.status(404).json({
      message: 'Launch not aborted',
    });
  }
  return res.status(200).json(aborted);
}

module.exports = {
  getalllaunches,
  addnewlaunch,
  httpAbortLaunch,
};
