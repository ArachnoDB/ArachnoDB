import { pgTable, serial, text, integer, uuid, type AnyPgColumn } from "drizzle-orm/pg-core";
import { usersTable } from "./users";
import { reviewsTable } from "./reviews";

export const commentsTable = pgTable("comments", {
    id: serial().primaryKey(),
    text: text().notNull(),
    rating: integer().notNull().default(0),
    userId: uuid().notNull().references(() => usersTable.id, { onDelete: "cascade" }),
    reviewId: integer().notNull().references(() => reviewsTable.id, { onDelete: "cascade" }),
    parentId: integer().references((): AnyPgColumn => commentsTable.id, { onDelete: "cascade" }),
});