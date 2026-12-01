import express, { type Express, type Request, type Response } from 'express';
import { toNodeHandler } from 'better-auth/node';

import router from './routes/index.ts';
import { auth } from './auth.ts';

const app: Express = express();

// Better Auth owns /api/auth/* and must see the raw request body,
// so this is mounted before any body parser.
app.all('/api/auth/*splat', toNodeHandler(auth));

app.use('/api/v1', router);


app.get('/', (req: Request, res: Response) => {
  res.send('Hello Rail Buddy');
});

// app.listen(3000);


export default app;
