import { pgTable, serial, integer, text, date } from "drizzle-orm/pg-core";

export const reviewsTable = pgTable("reviews", {
    id: serial().primaryKey(),
    value: integer().notNull(),
    description: text().notNull(),
    rating: integer().notNull().default(0),
    postedAt: date().notNull().defaultNow(),
});
