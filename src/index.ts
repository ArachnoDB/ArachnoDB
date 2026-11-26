import { Hono } from 'hono'
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { relations } from './db/relations';
import {
    usersTable,
    gamesTable,
    reviewsTable,
    commentsTable,
    reportsTable,
} from './db/schema';

const db = drizzle(process.env.DATABASE_URL!, {relations});

const app = new Hono();

app.get('/', (c) => {
  return c.text('Hello Hono!')
});

app.post('/seed', async (c) => {
  const [user1] = await db
    .insert(usersTable)
    .values({
      username: "test1",
      email: "test1@example.com",
      passwordHash: "placeholder1",
    })
    .returning();

  const [user2] = await db
    .insert(usersTable)
    .values({
      username: "test2",
      email: "test2@example.com",
      passwordHash: "placeholder2",
    })
    .returning();

  const [game] = await db
    .insert(gamesTable)
    .values({
      name: "Skyrim",
      releaseDate: "2011-11-11",
      genre: "role-playing-rpg",
    })
    .returning();

  const [review] = await db
    .insert(reviewsTable)
    .values({
      value: 8,
      description: "test-review",
      userId: user1.id,
      gameId: game.id,
    })
    .returning();

  const [parentComment] = await db
    .insert(commentsTable)
    .values({
      text: "test_comment_review",
      userId: user2.id,
      reviewId: review.id,
    })
    .returning();

  const [replyComment] = await db
    .insert(commentsTable)
    .values({
      text: "test_comment_comment",
      userId: user1.id,
      reviewId: review.id,
      parentId: parentComment.id,
    })
    .returning();

  const [report_c] = await db
    .insert(reportsTable)
    .values({
      text: "test_report_comment",
      userId: user2.id,
      commentId: replyComment.id,
    })
    .returning();

  const [report_r] = await db
    .insert(reportsTable)
    .values({
      text: "test_report_review",
      userId: user2.id,
      reviewId: review.id,
    })
    .returning();

  return c.json({ user1, user2, game, review, parentComment, replyComment, report_c, report_r });
})

export default app;
