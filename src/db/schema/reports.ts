import { pgTable, serial, text, date } from "drizzle-orm/pg-core";

export const reportsTable = pgTable("reports", {
    id: serial().primaryKey(),
    text: text(),
    createdAt: date().notNull().defaultNow(),
});
