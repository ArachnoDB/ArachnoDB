import { eq } from "drizzle-orm";
import { db } from "../../db";
import { usersTable } from "../../db/schema";
import type { CreateUserInput, UpdateUserInput } from "./schema";
import { hashPass } from "../../lib/password";

const publicUserColumns = {
    id: usersTable.id,
    username: usersTable.username,
    registeredAt: usersTable.registeredAt,
}

const privateUserColumns = {
    ...publicUserColumns,
    email: usersTable.email,
}

export async function getUsers() {
    return await db.select(publicUserColumns).from(usersTable);
}

export async function getUserByUsername(username: string) {
    const [user] = await db
    .select(publicUserColumns)
    .from(usersTable)
    .where(eq(usersTable.username, username))
    .limit(1);

    return user ?? null;
}

export async function createUser(input: CreateUserInput) {
    const passwordHash = await hashPass(input.password);

    const [created] = await db
        .insert(usersTable)
        .values({
            username: input.username,
            email: input.email,
            passwordHash,
        })
        .returning(publicUserColumns);

    return created;
}

export async function updateUser(id: string, input: UpdateUserInput) {
    const { password, ...rest } = input;
    const updateData: Partial<typeof usersTable.$inferInsert> = {...rest}

    if (password) {
        updateData.passwordHash = await hashPass(password);
    }

    const [updated] = await db
        .update(usersTable)
        .set(updateData)
        .where(eq(usersTable.id, id))
        .returning(privateUserColumns);

    return updated ?? null;
}

export async function deleteUser(id: string) {
    const [deleted] = await db
        .delete(usersTable)
        .where(eq(usersTable.id, id))
        .returning(publicUserColumns);

    return deleted ?? null;
}