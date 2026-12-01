import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getCurrentLocation, LocationError } from '../utils/geolocation.ts';

function setPosition(coords: object) {
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: {
    geolocation: { getCurrentPosition: (success: (position: object) => void) => success({ coords }) }
  }});
}

test('accepts a valid location', async () => {
  setPosition({ latitude: 18.5, longitude: 73.8, accuracy: 10 });
  assert.deepEqual(await getCurrentLocation(), { latitude: 18.5, longitude: 73.8, accuracy: 10 });
});

test('rejects invalid coordinates and accuracy', async () => {
  for (const coords of [
    { latitude: 91, longitude: 73, accuracy: 1 },
    { latitude: 18, longitude: NaN, accuracy: 1 },
    { latitude: 18, longitude: 73, accuracy: -1 },
  ]) {
    setPosition(coords);
    await assert.rejects(getCurrentLocation(), LocationError);
  }
});
