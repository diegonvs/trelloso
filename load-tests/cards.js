import http from 'k6/http';
import { check, sleep } from 'k6';
import { options as baseOptions } from './test-config.js';

const seedData = {
  lists: JSON.parse(__ENV.LISTS || '[]'),
};

export let options = baseOptions;

export default function () {
  // Pega uma list aleatória para criar o card
  const listId = seedData.lists[Math.floor(Math.random() * seedData.lists.length)];
  const url = `http://localhost:3000/cards`;

  // Payload do card
  const payload = JSON.stringify({
    title: `Card ${Math.floor(Math.random() * 1000)}`,
    description: 'Random card description',
    listId: listId,
    position: 0, // posição inicial
  });

  const params = { headers: { 'Content-Type': 'application/json' } };
  const res = http.post(url, payload, params);

  check(res, {
    'status is 201': (r) => r.status === 201,
    'has id': (r) => r.json('_id') !== undefined,
  });

  sleep(1);
}
