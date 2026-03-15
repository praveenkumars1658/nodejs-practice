// const http = require('https');

// const request = http.request('https://www.google.com', (res) => {
//   res.on('data', (chunk) => {
//     console.log('data is ' + chunk);
//   }); // here we just prepared thw request

//   // res.end method is called whenthe response  is  received completely
//   res.on('end', () => {
//     console.log('end no more data');
//   });
// });  -----> here we are taking the request object and accesing the request method

// request.end(); // here we actaually send the request  using request.end()

// const { request } = require('https');

// const request1 = request('https://www.google.com', (res) => {
//   res.on('data', (chunk) => {
//     console.log('data is ' + chunk);
//   }); // here we just prepared thw request

//   // res.end method is called whenthe response  is  received completely
//   res.on('end', () => {
//     console.log('end no more data');
//   });
// });-------> here we know that we are going to use only the request method so we imported that only

// request1.end(); // here we actaually send the request  using request.end()

const { get } = require('https');

get('https://www.google.com', (res) => {
  res.on('data', (chunk) => {
    console.log('data is ' + chunk);
  }); // here we just prepared thw request

  // res.end method is called whenthe response  is  received completely
  res.on('end', () => {
    console.log('end no more data');
  });
});
// here we know that get request is going to be used thats why we imported get directly when we use the methiods like get,put,post
//then no need to call request1.end(); mwthos to send request ,which is done automatically here
