import { pgTable, serial, text, integer } from "drizzle-orm/pg-core";

export const commentsTable = pgTable("comments", {
    id: serial().primaryKey(),
    text: text().notNull(),
    rating: integer().notNull().default(0),
});
