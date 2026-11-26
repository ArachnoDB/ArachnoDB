import { pgTable, serial, integer, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { usersTable } from "./users";
import { gamesTable } from "./games";

export const reviewsTable = pgTable("reviews", {
    id: serial().primaryKey(),
    value: integer().notNull(),
    description: text().notNull(),
    rating: integer().notNull().default(0),
    postedAt: timestamp().notNull().defaultNow(),
    userId: uuid().notNull().references(() => usersTable.id, { onDelete: "cascade" }),
    gameId: integer().notNull().references(() => gamesTable.id, { onDelete: "cascade" }),
});