// const express = require('express');
// const cluster = require('cluster');
// const os = require('os');

// const app = express();

// function delay(ms) {
//   const date = Date.now();
//   let currentDate = null;
//   do {
//     currentDate = Date.now();
//   } while (currentDate - date < ms);
// }

// app.get('/', (req, res) => {
//   res.send(`performance process id ${process.pid}`);
// });

// app.get('/timers', (req, res) => {
//   delay(5000);
//   res.send('ding ding ding  process id ' + process.pid);
// });

// if (cluster.isMaster) {
//   // 1.master creates a worker
//   // 2. manages workers
//   //3. sends jobs to workers
//   //4.Restarts workers if they crash
//   // don not handle http request
//   console.log('master process started ');
//   cluster.fork();
//   cluster.fork();
//   // instead of doing manually this we can automate wirh os
//   const numnberofcpus = os.cpus().length;
//   for (let i = 0; i < numnberofcpus; i++) {
//     cluster.fork();
//   }
// } else {
//   //Runs your Express app
//   //Listens on the port
//   //Handles incoming requests

//   console.log('worker process started');
//   app.listen(3009, () => {
//     console.log('listening on port 3009');
//   });
// }

// clustering allows us to cretate multiple process side by side nothing but runs in parallel at the same time
// clustering is used to increase the performance
// master process only runs at initaill stage to start the worker process(because  from master process only we created the worker process)

// instaed of using the above cluster we cqn use the pm2(process  manager) built on the top of cluster

const express = require('express');

const app = express();

function delay(ms) {
  const date = Date.now();
  let currentDate = null;
  do {
    currentDate = Date.now();
  } while (currentDate - date < ms);
}

app.get('/', (req, res) => {
  res.send(`performance process id ${process.pid}`);
});

app.get('/timers', (req, res) => {
  delay(5000);
  res.send('ding ding ding  process id ' + process.pid);
});

app.listen(3009, () => {
  console.log('listening on port 3009');
});
