const request = require('supertest');
const app = require('../../../App');

const { mongoconnect, mongodisconnect } = require('../../../services/mongo');

describe('testing the  get all launches', () => {
  beforeAll(async () => {
    await mongoconnect();
  });

  afterAll(async () => {
    await mongodisconnect();
  });

  describe('testing the  get all launches', () => {
    test('it should respond with status code  200', async () => {
      const response = await request(app)
        .get('/v1/launches')
        .expect(200)
        .expect('Content-Type', /json/);
    });
  });

  describe('post launches', () => {
    const completeLaunchData = {
      mission: 'Kepler Exploration X',
      rocket: 'Explorer IS1',
      target: 'Kepler-442 b',
      launchDate: 'December 27, 2030',
    };

    const launchdatawithoutdate = {
      mission: 'Kepler Exploration X',
      rocket: 'Explorer IS1',
      target: 'Kepler-442 b',
    };

    const invalidlaunchdata = {
      mission: 'Kepler Exploration X',
      rocket: 'Explorer IS1',
      target: 'Kepler-442 b',
      launchDate: 'zoot',
    };
    test('it should post launches with 201 status code ', async () => {
      const response = await request(app)
        .post('/v1/launches')
        .send(completeLaunchData)
        .expect('Content-Type', /json/)
        .expect(201);

      const requestdate = new Date(completeLaunchData.launchDate).valueOf();
      const responsedate = new Date(response.body.launchDate).valueOf();

      expect(requestdate).toBe(responsedate);

      expect(response.body).toMatchObject(launchdatawithoutdate);
    });

    test('it should return missing required lauycnh properyy', async () => {
      const response = await request(app)
        .post('/v1/launches')
        .send(launchdatawithoutdate)
        .expect(400);

      // console.log('response', response);

      const responsebody = response.body;
      expect(responsebody).toStrictEqual({
        message: 'Missing required launch property',
      });
    });

    test('it should give invalid laucnh format', async () => {
      const response = await request(app)
        .post('/v1/launches')
        .send(invalidlaunchdata)
        .expect(400);

      const responsebody = response.body;
      expect(responsebody).toStrictEqual({
        message: 'Invalid launch date',
      });
    });
  });
});
