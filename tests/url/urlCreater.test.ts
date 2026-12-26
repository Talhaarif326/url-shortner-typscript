import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest';
import setupTestDb from '../support/setup.db.ts';
import app from '../../src/app.ts';
import request from 'supertest';
import UserModel from '../../src/model/userModel.ts';
import jwt from 'jsonwebtoken';

beforeAll(async () => {
  await setupTestDb.connectToTestDb();
});

beforeEach(async () => {
  await setupTestDb.clearTestDb();
});

afterAll(async () => {
  await setupTestDb.deleteTestDb();
});

describe('URL creation', () => {
  it('creates a short URL for an authenticated user', async () => {
    const user = await UserModel.create({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'password123',
    });

    const jwtSecret = process.env.JWT_SECRET as string;
    const jwtExpiry = Number(process.env.JWT_EXPIRES_IN);

    const jwtToken = jwt.sign({ id: user._id }, jwtSecret, {
      expiresIn: jwtExpiry,
    });

    // Act
    const response = await request(app)
      .post('/api/v1/urls/shorten')
      .set('Authorization', `Bearer ${jwtToken}`)
      .send({ originalUrl: 'https://example.com' });

    expect(response.status).toBe(201);
    expect(response.body.status).toBe('success');
    expect(response.body.message).toBe('Short URL created');
    expect(response.body.data).toHaveProperty('urlSlug');
    expect(response.body.data).toHaveProperty('originalUrl');
    expect(response.body.data).toHaveProperty('shortUrl');
  });

  it('rejects an invalid original URL', async () => {
    const user = await UserModel.create({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'password123',
    });

    const jwtToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, {
      expiresIn: Number(process.env.JWT_EXPIRES_IN),
    });

    const response = await request(app)
      .post('/api/v1/urls/shorten')
      .set('Authorization', `Bearer ${jwtToken}`)
      .send({ originalUrl: 'not-a-url' });

    expect(response.status).toBe(400);
    expect(response.body.status).toBe('fail');
    expect(response.body.message).toContain('Invalid URL');
  });
});
