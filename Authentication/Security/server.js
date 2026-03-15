const https = require('https');
const fs = require('fs');
const express = require('express');
const path = require('path');
const helmet = require('helmet');
const passport = require('passport');
const Cookiesession = require('cookie-session');
const { Strategy } = require('passport-google-oauth20');
require('dotenv').config();

const config = {
  CLIENT_ID: process.env.CLIENT_ID,
  CLIENT_SECRET: process.env.CLIENT_SECRET,
  CLIENT_KEY1: process.env.CLIENT_KEY1,
  CLIENT_KEY2: process.env.CLIENT_KEY2,
};

// save the cookies data to the browser
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// retrieve the cookies data
passport.deserializeUser((id, done) => {
  done(null, id);
});

passport.use(
  new Strategy(
    {
      clientID: config.CLIENT_ID,
      clientSecret: config.CLIENT_SECRET,
      callbackURL: '/auth/google/callback',
    },
    (accessToken, refreshToken, profile, done) => {
      return done(null, profile);
    },
  ),
);

const app = express();
app.use(helmet()); // helmet is middleware for security,  which sends only the minimal required data to the client

app.use(
  Cookiesession({
    name: 'session',
    keys: [config.CLIENT_KEY1, config.CLIENT_KEY2],
    maxAge: 24 * 60 * 60 * 1000,
  }),
);

app.use(passport.initialize());
app.use(passport.session());

function loggedIn(req, res, next) {
  // passport attached the user to the request
  const isuserloggedIn = req.user;
  if (isuserloggedIn) {
    next();
  } else {
    return res.json({
      message: 'You are not logged in, plz login first',
    });
  }
}
const port = process.env.PORT || 3000;

const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem'),
};

https.createServer(options, app).listen(port, () => {
  console.log(`Server started on port ${port}`);
});

app.get('/auth/google', passport.authenticate('google', { scope: ['email'] }));

app.get(
  '/auth/google/callback',
  passport.authenticate('google', {
    successRedirect: '/',
    failureRedirect: '/failure',
    session: true,
  }),
);

app.get('/auth/logout', (req, res) => {
  // passport attached the logout to the request
  req.logout();
  return res.redirect('/');
});

app.get('/secret', loggedIn, (req, res) => {
  console.log('USER:', req.user);
  return res.send('your personal secret value is 1234');
});

app.get('/failure', (req, res) => {
  return res.send('failed to login');
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Public', 'index.html'));
});

// // how the flow is working
// Yes. Code-wise, your understanding is correct.
// When you hit this route:

// app.get('/auth/google', passport.authenticate('google', { scope: ['email'] }));

// the middleware from Passport.js using passport-google-oauth20 does the following internally.

// 1️⃣ Express receives the request

// Request:

// GET /auth/google

// Express executes this handler:

// passport.authenticate('google', { scope: ['email'] })
// 2️⃣ Passport calls the Google Strategy

// Because you configured earlier:

// passport.use(
//   new Strategy({
//     clientID: config.CLIENT_ID,
//     clientSecret: config.CLIENT_SECRET,
//     callbackURL: '/auth/google/callback',
//   }, verifyFn)
// );

// Passport now uses this Google Strategy configuration.

// 3️⃣ Strategy builds the Google authorization URL

// The strategy constructs an authorization URL using:

// clientID

// callbackURL

// scope

// response_type=code

// Internally something like this happens:

// const authorizationURL =
//   "https://accounts.google.com/o/oauth2/v2/auth" +
//   "?client_id=" + CLIENT_ID +
//   "&redirect_uri=" + CALLBACK_URL +
//   "&response_type=code" +
//   "&scope=email";

// Result:

// https://accounts.google.com/o/oauth2/v2/auth
// ?client_id=XXXX
// &redirect_uri=http://localhost:3000/auth/google/callback
// &response_type=code
// &scope=email
// 4️⃣ Passport sends HTTP redirect

// Passport responds with:

// HTTP 302 Redirect
// Location: https://accounts.google.com/o/oauth2/v2/auth?...

// In code terms:

// res.redirect(authorizationURL);

// So the browser moves to Google's login page.

// 5️⃣ Browser loads Google login page

// The user now sees the Google authentication UI.

// If the user is not logged in:

// Google asks for email + password

// If already logged in:

// Google shows permission screen

// Because you requested:

// scope: ['email']
// 6️⃣ After login Google redirects back

// Google sends the user to your callback:

// /auth/google/callback?code=AUTH_CODE

// Example:

// http://localhost:3000/auth/google/callback?code=4/xyz123
// 7️⃣ Your callback route runs

// Your code:

// app.get(
//   '/auth/google/callback',
//   passport.authenticate('google', {
//     successRedirect: '/secret',
//     failureRedirect: '/failure',
//     session: false,
//   }),
// );

// Now Passport:

// extracts code

// sends request to Google token endpoint

// exchanges code → accessToken

// fetches profile

// calls your verify function

// 8️⃣ Verify function executes

// Your function:

// (accessToken, refreshToken, profile, done) => {
//   return done(null, profile);
// }

// Passport receives the profile and authentication succeeds.

// 9️⃣ Redirect occurs

// Because of:

// successRedirect: '/secret'

// User goes to:

// /secret

// ✅ So the key answer to your question

// Yes.

// When you hit:

// /auth/google

// Passport builds the Google authorization URL and sends a redirect to the browser, which loads the Google sign-in page.

// Authentication does not happen yet.
// Authentication happens only after /auth/google/callback.

// If you want, I can also show the exact internal flow inside passport.authenticate() (middleware → strategy → redirect → callback) which will make Passport much clearer when debugging.
