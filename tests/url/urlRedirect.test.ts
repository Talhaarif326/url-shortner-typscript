import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import app from '../../src/app.ts';
import UrlModel from '../../src/model/urlModel.ts';
import UserModel from '../../src/model/userModel.ts';
import setupTestDb from '../support/setup.db.ts';

beforeAll(async () => {
  await setupTestDb.connectToTestDb();
});

beforeEach(async () => {
  await setupTestDb.clearTestDb();
});

afterAll(async () => {
  await setupTestDb.deleteTestDb();
});

describe('URL redirection', () => {
  it('redirects to the original URL for a known short code', async () => {
    const user = await UserModel.create({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'password123',
    });
    const originalUrl = 'https://example.com/path';
    const shortCode = 'abc1234';

    await UrlModel.create({
      originalUrl,
      shortUrl: shortCode,
      user: user._id,
    });

    const response = await request(app)
      .get(`/api/v1/urls/${shortCode}`)
      .redirects(0);

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe(originalUrl);
  });

  it('returns 404 when the short code does not exist', async () => {
    const response = await request(app).get('/api/v1/urls/unknown1');

    expect(response.status).toBe(404);
    expect(response.body.status).toBe('fail');
    expect(response.body.message).toBe('URL not found');
  });
});
