import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { createUserSchema, updateUserSchema, userIdParamSchema } from './schema';
import * as userService from './service';

export const userRoutes = new Hono()
    .get("/", async (c) => {
        const users = await userService.getUsers();
        return c.json(users, 200);
    })
    .get("/:username", async (c) => {
        const user = await userService.getUserByUsername(c.req.param("username"));
        if (!user) return c.json({ message: "User not found" }, 404);
        return c.json(user, 200)
    })
    .post("/", zValidator("json", createUserSchema), async (c) => {
        const created = await userService.createUser(c.req.valid("json"));
        return c.json(created, 201);
    })
    .patch(
        "/:id", 
        zValidator("param", userIdParamSchema), 
        zValidator("json", updateUserSchema), 
        async (c) => {
            const { id } = c.req.valid("param");
            const updated = await userService.updateUser(id, c.req.valid("json"));
            if (!updated) return c.json({message: "User not found"}, 404);
            return c.json(updated, 200);
        }
    )
    .delete("/:id", zValidator("param", userIdParamSchema), async (c) => {
        const { id } = c.req.valid("param");
        const deleted = await userService.deleteUser(id);
        if (!deleted) return c.json({message: "User not found"}, 404);
        return c.json(deleted, 200);
    })