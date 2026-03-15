const path = require('path');
const fs = require('fs');
const { parse } = require('csv-parse');
const planets = require('./planets.schema');
const { truncate } = require('fs/promises');

// const habitablePlanets = [];

function isHabitablePlanet(planet) {
  return (
    planet['koi_disposition'] === 'CONFIRMED' &&
    planet['koi_insol'] > 0.36 &&
    planet['koi_insol'] < 1.11 &&
    planet['koi_prad'] < 1.6
  );
}

function loadplanetsdata() {
  return new Promise((resolve, reject) => {
    fs.createReadStream(
      path.join(__dirname, '..', '..', 'src', 'data', 'kepler_data.csv'),
    )
      .pipe(
        parse({
          comment: '#',
          columns: true,
        }),
      )
      .on('data', async (data) => {
        if (isHabitablePlanet(data)) {
          // TODO:use upsert method
          // habitablePlanets.push(data);
          // await planets.create({
          //   keplerName: data.kepler_name,
          // });

          // await planets.updateOne(
          //   {
          //     keplerName: data.kepler_name,
          //   },
          //   {
          //     keplerName: data.kepler_name,
          //   },
          //   {
          //     upsert: true,
          //   },
          // );

          await insertplanet(data);
        }
      })
      .on('error', (err) => {
        console.log(err);
        reject(err);
      })
      .on('end', async () => {
        // console.log(
        //   habitablePlanets.map((planet) => {
        //     return planet['kepler_name'];
        //   }),
        // );
        const countPlanetsFound = (await getallplanetsfromlist()).length;
        console.log(`${countPlanetsFound} habitable planets found!`);
        resolve();
      });
  });
}

async function getallplanetsfromlist() {
  // return habitablePlanets;
  return await planets.find({});
}

async function insertplanet(planet) {
  await planets.updateOne(
    {
      keplerName: planet.kepler_name,
    },
    {
      keplerName: planet.kepler_name,
    },
    {
      upsert: true,
    },
  );
}

module.exports = {
  loadplanetsdata,
  getallplanetsfromlist,
};
