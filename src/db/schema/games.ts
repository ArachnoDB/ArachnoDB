import { pgTable, serial, text, date, pgEnum } from "drizzle-orm/pg-core";

export const genreEnum = pgEnum('genre', ["point-and-click", "fighting", "shooter", "music", "platform", "puzzle", "racing", "real-time-strategy-rts", "role-playing-rpg", "simulator"])

export const gamesTable = pgTable("games", {
    id: serial().primaryKey(),
    name: text().notNull(),
    releaseDate: date().notNull(),
    genre: genreEnum(),
})