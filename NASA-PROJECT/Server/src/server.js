const http = require('http');
const { mongoconnect, mongodisconnect } = require('./services/mongo');

const app = require('./App');

const PORT = process.env.PORT || 8000;

const { loadplanetsdata } = require('./Models/planets.model');

const server = http.createServer(app);

async function startserver() {
  await mongoconnect();
  console.log('MongoDB connection ready BRO');

  await loadplanetsdata();

  server.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));
}

startserver();
