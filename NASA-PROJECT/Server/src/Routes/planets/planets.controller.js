const { getallplanetsfromlist } = require('../../Models/planets.model');

async function getallplanets(req, res) {
  res.status(200).json(await getallplanetsfromlist());
}

module.exports = {
  getallplanets,
};
