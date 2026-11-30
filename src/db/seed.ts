import { db } from "./index";
import {
    usersTable,
    gamesTable,
    reviewsTable,
    commentsTable,
    reportsTable,
} from "./schema";

async function seed() {
    console.log("Seeding database...");

    await db.transaction(async (tx) => {
        await tx.delete(usersTable);
        await tx.delete(gamesTable);
        
        const [user1, user2] = await tx
            .insert(usersTable)
            .values([
                {
                    username: "test1",
                    email: "test1@example.com",
                    passwordHash: await Bun.password.hash("password123"),
                },
                {
                    username: "test2",
                    email: "test2@example.com",
                    passwordHash: await Bun.password.hash("password123"),
                },
            ])
            .returning();

        const [game] = await tx
            .insert(gamesTable)
            .values({
                name: "Skyrim",
                releaseDate: "2011-11-11",
                genre: "role-playing-rpg",
            })
            .returning();

        const [review] = await tx
            .insert(reviewsTable)
            .values({
                value: 8,
                description: "test-review",
                userId: user1.id,
                gameId: game.id,
            })
            .returning();

        const [parentComment] = await tx
            .insert(commentsTable)
            .values({
                text: "test_comment_review",
                userId: user2.id,
                reviewId: review.id,
            })
            .returning();

        const [replyComment] = await tx
            .insert(commentsTable)
            .values({
                text: "test_comment_comment",
                userId: user1.id,
                reviewId: review.id,
                parentId: parentComment.id,
            })
            .returning();

        await tx.insert(reportsTable).values([
            {
                text: "test_report_comment",
                userId: user2.id,
                commentId: replyComment.id,
            },
            {
                text: "test_report_review",
                userId: user2.id,
                reviewId: review.id,
            },
        ]);
    });

    console.log("Seeding complete.");
}

seed()
    .catch((err) => {
        console.error("Seed failed:", err);
        process.exitCode = 1;
    })
    .finally(async () => {
        await db.$client.end();
    });