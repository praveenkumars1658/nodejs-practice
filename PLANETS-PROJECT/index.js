const { parse } = require('csv-parse');
const fs = require('fs');

const readableStream = fs.createReadStream('./kepler_data.csv');
const result = [];

readableStream
  .pipe(
    parse({
      comment: '#',
      columns: true,
    }),
  )
  .on('data', (chunk) => {
    result.push(chunk);
  })

  .on('error', (err) => {
    console.log(err);
  });

readableStream.on('end', () => {
  console.log(result);
  console.log('end of reading the stream');
});
