export const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
export const DEFAULT_SLEEP = 1; // segundos entre requests

export const options = {
  stages: [
    { duration: '30s', target: 10 },
    { duration: '1m', target: 50 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% das requests abaixo de 500ms
  },
};
