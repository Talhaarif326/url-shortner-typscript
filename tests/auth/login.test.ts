import setupTestDb from '../support/setup.db.ts';
import request from 'supertest';
import app from '../../src/app.ts';
import UserModel from '../../src/model/userModel.ts';
import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest';

beforeAll(async () => {
  await setupTestDb.connectToTestDb();
});

beforeEach(async () => {
  await setupTestDb.clearTestDb();
});

afterAll(async () => {
  await setupTestDb.deleteTestDb();
});

describe('Authentication', () => {
  it('Authenticate User with Valid credentials and return 200', async () => {
    // Arrange
    // Set up inputs and any required test data.

    await UserModel.create({
      name: 'test',
      email: 'test@example.com',
      password: 'pass1234',
    });

    // Act
    const response = await request(app).post('/api/v1/users/login').send({
      email: 'test@example.com',
      password: 'pass1234',
    });

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Login successful');
    expect(response.body.status).toBe('success');
    expect(response.body.data).toHaveProperty('name');
    expect(response.body.data).toHaveProperty('email');
    expect(response.body.data).toHaveProperty('token');
  });

  it('should return 401 for invalid credentials', async () => {
    // Arrange
    await UserModel.create({
      name: 'test',
      email: 'test@example.com',
      password: 'pass1234',
    });

    // Act
    const response = await request(app).post('/api/v1/users/login').send({
      email: 'test@example.com',
      password: 'wrongpassword',
    });

    // Assert
    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Invalid credentials');
  });
});
