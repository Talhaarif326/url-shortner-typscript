import setupTestDb from '../support/setup.db.ts';
import request from 'supertest';
import app from '../../src/app.ts';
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
  it('create User with Valid credentials and return 201', async () => {
    // Arrange
    // Set up inputs and any required test data.

    // Act
    const response = await request(app).post('/api/v1/users/signup').send({
      name: 'test',
      email: 'test@example.com',
      password: 'pass1234',
      confirmPassword: 'pass1234',
    });

    // Assert
    expect(response.status).toBe(201);
    expect(response.body.message).toBe('User created successfully');
    expect(response.body.status).toBe('success');
    expect(response.body.data).toHaveProperty('name');
    expect(response.body.data).toHaveProperty('email');
    expect(response.body.data).toHaveProperty('token');
  });

  it('should return 401 for invalid credentials', async () => {
    // Arrange
    // Act
    const response = await request(app).post('/api/v1/users/signup').send({
      name: 'test',
      email: 'test@example.com',
      password: 'wrogpassword',
      confirmPassword: 'wrongpassword',
    });

    // Assert
    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Password Do Not Match');
  });

  it('should return 400 for missing required fields', async () => {
    // Arrange
    // Act
    const response = await request(app).post('/api/v1/users/signup').send({
      email: 'test@example.com',
      password: 'pass1234',
      confirmPassword: 'pass1234',
    });

    // Assert
    expect(response.status).toBe(400);
  });
});
