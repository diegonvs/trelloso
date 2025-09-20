import http from 'k6/http';
import { check, sleep } from 'k6';
import { options as baseOptions } from './test-config.js';

const seedData = {
  boards: JSON.parse(__ENV.BOARDS || '[]'),
};

export let options = baseOptions;

export default function () {
  const boardId = seedData.boards[Math.floor(Math.random() * seedData.boards.length)];
  const url = `http://localhost:3000/boards/${boardId}`;

  const res = http.get(url);

  check(res, { 'status is 200': r => r.status === 200 });

  sleep(1);
}
