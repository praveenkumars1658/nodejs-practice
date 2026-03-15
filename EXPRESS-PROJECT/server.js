const express = require('express');
const app = express();
const port = 3000;

const friendsrouter = require('./Router/friends.router');

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

// const friends = [
//   {
//     id: '11',
//     name: 'ali',
//   },
//   {
//     id: '22',
//     name: 'ahmed',
//   },
// ];

app.use((req, res, next) => {
  console.log('middlewar ewith  request' + req.url, 'with method', req.method);
  next();
});

app.use('/friends', friendsrouter);
// app.use('/friends/:id', friendsrouter);

// app.get('/', friendcontroller.friendsrootpage);

friendsrouter.get('/friends', (req, res) => {
  res.send(friends);
  // res.json(friends); // if you wan to send in the from of json object
});
