import { z } from "zod";

export const userIdParamSchema = z.object({
    id: z.uuid("Invalid user ID"),
})

export const createUserSchema = z.object({
    username: z
        .string()
        .trim()
        .min(3, "Username must be at least 3 characters long!")
        .max(64, "Username must be at most 64 characters long!"),
    email: z
        .email("Invalid e-mail address!")
        .trim()
        .max(255),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters long!")
});

export const updateUserSchema = createUserSchema.partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field must be provided",
})

export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
