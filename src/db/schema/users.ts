import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id: uuid().primaryKey().defaultRandom(),
    username: varchar({length: 64}).unique().notNull(),
    email: varchar({length: 255}).unique().notNull(),
    passwordHash: varchar({length: 255}).notNull(),
    registeredAt: timestamp().defaultNow(),
});
