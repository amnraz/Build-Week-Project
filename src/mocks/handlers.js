import { rest } from 'msw';

export const handlers = [
  rest.post('http://localhost:5000/api/auth/register', (req, res, ctx) => {
    // You can check req.body here and return appropriate response
    return res(
      ctx.status(201),
      ctx.json({ message: 'User registered successfully (mock)' })
    );
  }),

  rest.post('http://localhost:5000/api/auth/login', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({ token: 'mock-jwt-token', user: { id: 1, username: 'mockuser' } })
    );
  }),
];
