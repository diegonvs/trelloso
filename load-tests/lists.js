import http from 'k6/http';
import { check, sleep } from 'k6';
import { options as baseOptions } from './test-config.js';

const seedData = {
  lists: JSON.parse(__ENV.LISTS || '[]'),
};

export let options = baseOptions;

export default function () {
  const listId = seedData.lists[Math.floor(Math.random() * seedData.lists.length)];
  const url = `http://localhost:3000/lists/${listId}`;

  const res = http.get(url);
  check(res, { 'status is 200': r => r.status === 200 });

  sleep(1);
}


