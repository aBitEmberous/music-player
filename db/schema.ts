import { sqliteTable, int, text } from "drizzle-orm/sqlite-core";

export const song = sqliteTable("song", {
    id: int().primaryKey({ autoIncrement: true }),
    title: text().notNull(),
    artist: text().notNull(),
    album: text().notNull(),
    genre: text(),
    thumbnail_description: text(),
    thumbnail_uri: text(),

    // forcefully unique so songs dont end up being added twice
    song_uri: text().notNull().unique(),
});

export const playlist = sqliteTable("playlist", {
    id: int().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
    thumbnail_uri: text(),
});

export const playlist_song = sqliteTable("playlist_song", {
    playlist_id: int()
        .references(() => playlist.id, { onDelete: "cascade" })
        .notNull(),
    song_id: int()
        .references(() => song.id, { onDelete: "cascade" })
        .notNull(),
});

export const album = sqliteTable("album", {
    id: int().notNull().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
    thumbnail_uri: text(),
});

// analytics

export const song_analytics = sqliteTable("song_analytics", {
    song_id: int()
        .references(() => song.id, { onDelete: "cascade" })
        .notNull()
        .unique(),
    plays: int().notNull().default(0),
});
