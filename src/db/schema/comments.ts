import { pgTable, serial, text, integer, uuid, type AnyPgColumn, timestamp } from "drizzle-orm/pg-core";
import { usersTable } from "./users";
import { reviewsTable } from "./reviews";

export const commentsTable = pgTable("comments", {
    id: serial().primaryKey(),
    text: text().notNull(),
    rating: integer().notNull().default(0),
    postedAt: timestamp().notNull().defaultNow(),
    userId: uuid().notNull().references(() => usersTable.id, { onDelete: "cascade" }),
    reviewId: integer().notNull().references(() => reviewsTable.id, { onDelete: "cascade" }),
    parentId: integer().references((): AnyPgColumn => commentsTable.id, { onDelete: "cascade" }),
});