import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
    usersTable: {
        reviews: r.many.reviewsTable(),
        comments: r.many.commentsTable(),
        reports: r.many.reportsTable(),
    },
    gamesTable: {
        reviews: r.many.reviewsTable(),
    },
    reviewsTable: {
        user: r.one.usersTable({
            from: r.reviewsTable.userId,
            to: r.usersTable.id,
        }),
        game: r.one.gamesTable({
            from: r.reviewsTable.gameId,
            to: r.gamesTable.id,
        }),
        comments: r.many.commentsTable(),
        reports: r.many.reportsTable(),
    },
    commentsTable: {
        user: r.one.usersTable({
            from: r.commentsTable.userId,
            to: r.usersTable.id,
        }),
        review: r.one.reviewsTable({
            from: r.commentsTable.reviewId,
            to: r.reviewsTable.id,
        }),
        parent: r.one.commentsTable({
            from: r.commentsTable.parentId,
            to: r.commentsTable.id,
            alias: "comment_replies",
        }),
        replies: r.many.commentsTable({
            alias: "comment_replies",
        }),
        reports: r.many.reportsTable(),
    },
    reportsTable: {
        user: r.one.usersTable({
            from: r.reportsTable.userId,
            to: r.usersTable.id,
        }),
        comment: r.one.commentsTable({
            from: r.reportsTable.commentId,
            to: r.commentsTable.id,
        }),
        review: r.one.reviewsTable({
            from: r.reportsTable.reviewId,
            to: r.reviewsTable.id,
        }),
    },
}));