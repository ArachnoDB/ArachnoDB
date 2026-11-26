import { Hono } from 'hono'
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { relations } from './db/relations';

const db = drizzle(process.env.DATABASE_URL!, {relations});

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

export default app
