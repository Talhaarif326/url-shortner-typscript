import { describe, expect, it } from 'vitest';
import mongoose from 'mongoose';

describe('Network Tests', () => {
  it(' Network & DB Failure Tests', async () => {
    await expect(
      fetch('http://localhost:3000/api/v1/something'),
    ).rejects.toThrow();
  });

  it('fails when request times out', async () => {
    await expect(
      fetch('http://localhost:3000/api/v1/something', {
        signal: AbortSignal.timeout(1000),
      }),
    ).rejects.toThrow();
  });

  it('fails when there is no internet / bad domain', async () => {
    await expect(
      fetch('http://this-domain-does-not-exist.invalid'),
    ).rejects.toThrow();
  });

  it('fails when MongoDB is unreachable', async () => {
    await expect(
      mongoose.connect('mongodb://127.0.0.1:59999/test', {
        serverSelectionTimeoutMS: 200,
      }),
    ).rejects.toThrow();
  });
});
