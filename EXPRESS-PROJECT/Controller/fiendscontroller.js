const model = require('../Model/friendsmodel');

function friendsrootpage(req, res) {
  res.send('hellos');
}

// const friends = [
//   {
//     id: '11',
//     name: 'ali',
//   },
//   {
//     id: '22',
//     name: 'ahmed',
//   },
// ]; // we need to move this model

function getfriend(req, res) {
  const id = String(req.params.id);
  const friend = model.find((f) => f.id === id);

  if (friend) {
    res.json(friend);
  } else {
    res.status(404).json({ message: 'friend not found' });
  }
}

module.exports = {
  friendsrootpage,
  getfriend,
};
