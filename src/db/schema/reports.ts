import { sql } from "drizzle-orm";
import { pgTable, serial, text, timestamp, integer, uuid, check } from "drizzle-orm/pg-core";
import { usersTable } from "./users";
import { commentsTable } from "./comments";
import { reviewsTable } from "./reviews";

export const reportsTable = pgTable("reports", 
    {
        id: serial().primaryKey(),
        text: text(),
        createdAt: timestamp().notNull().defaultNow(),
        userId: uuid().notNull().references(() => usersTable.id, { onDelete: "cascade" }),
        commentId: integer().references(() => commentsTable.id, { onDelete: "cascade" }),
        reviewId: integer().references(() => reviewsTable.id, { onDelete: "cascade" }),
    }, 
    (table) => [ check("report_target_check", sql`(${table.commentId} IS NOT NULL) <> (${table.reviewId} IS NOT NULL)`) ]
);
