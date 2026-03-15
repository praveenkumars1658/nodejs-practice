const mongoose = require('mongoose');

const MONGO_URL =
  'mongodb+srv://praveenkumars1658_db_user:jIsQAQVBv3niCQ7G@cluster-nasa.hkonsyp.mongodb.net/?appName=Cluster-nasa';

mongoose.connection.once('open', () => {
  console.log('MongoDB connection ready BRO');
});

mongoose.connection.on('error', (err) => {
  console.error(err);
});

async function mongoconnect() {
  await mongoose.connect(MONGO_URL);
}

async function mongodisconnect() {
  await mongoose.disconnect();
}

module.exports = {
  mongoconnect,
  mongodisconnect,
};
