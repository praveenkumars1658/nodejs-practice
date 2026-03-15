const launches = new Map();

const launchesmodel = require('./launches.schema');
const planetsmodel = require('./planets.schema');

const defaultFlightNumber = 100;

const launch = {
  flightNumber: 100,
  mission: 'Kepler Exploration X',
  rocket: 'Explorer IS1',
  launchDate: new Date('December 27, 2030'),
  target: 'Kepler-442 b',
  customers: ['ZTM', 'NASA'],
  upcoming: true,
  success: true,
};

// launches.set(launch.flightNumber, launch);

async function getalllaunchesfromlist() {
  // return Array.from(launches.values());
  return await launchesmodel.find({}, { _id: 0, __v: 0 });
}

async function addnewlaunchtolist(launch) {
  const planet = await planetsmodel.findOne({
    keplerName: launch.target,
  });

  if (!planet) {
    throw new Error('No matching planet found');
  }
  latestFlightNumber = (await latestFlightNumber()) + 1;
  const newlaunch = {
    ...launch,
    flightNumber: latestFlightNumber,
    customers: ['A', 'B', 'C'],
    upcoming: true,
    success: true,
  };
  // launches.set(
  //   latestFlightNumber,
  //   Object.assign(launch, {
  //     flightNumber: latestFlightNumber,
  //     customers: ['A', 'b', 'C'],
  //     upcoming: true,
  //     success: true,
  //   }),
  // );

  await savelaunch(newlaunch);
  return newlaunch;
}
async function savelaunch(launch) {
  return await launchesmodel.findOneAndUpdate(
    {
      flightNumber: launch.flightNumber,
    },
    launch,
    {
      upsert: true,
    },
  );
}

async function latestFlightNumber() {
  const latest = await launchesmodel.findOne().sort({
    flightNumber: -1,
  });
  if (!latest) {
    return defaultFlightNumber;
  }
  return latest.flightNumber;
}

async function abortlaunch(flightnumber) {
  // const aborted = launches.get(flightnumber);
  // aborted.upcoming = false;
  // aborted.success = false;
  // return aborted;
  return await launchesmodel.updateOne(
    {
      flightNumber: flightnumber,
    },
    {
      upcoming: false,
      success: false,
    },
  );
}

async function flightNumberexist(flightNumber) {
  return await launchesmodel.findOne({
    flightNumber,
  });
}

module.exports = {
  launches,
  addnewlaunchtolist,
  getalllaunchesfromlist,
  abortlaunch,
  flightNumberexist,
  savelaunch,
};
