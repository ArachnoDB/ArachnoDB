import { Hono } from "hono";
import { userRoutes } from "./routes/users";

export const app = new Hono()
    .basePath("/api")
    .get("/health", (c) => c.json({ok: true}))
    .route("/users", userRoutes)

app.onError((err, c) => {
    console.error(err);
    return c.json({message: "Internal server error"}, 500);
});

app.notFound((c) => c.json({message: "Not found"}, 404));

export type AppType = typeof app;