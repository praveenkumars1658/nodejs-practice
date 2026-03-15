const express = require('express');
const friendcontroller = require('../Controller/fiendscontroller');

const friendsrouter = express.Router();

friendsrouter.use((req, res, next) => {
  console.log('middlewar with friend  router request');
  next();
});

friendsrouter.get('/', friendcontroller.friendsrootpage);
friendsrouter.get('/:id', friendcontroller.getfriend);

module.exports = friendsrouter;
