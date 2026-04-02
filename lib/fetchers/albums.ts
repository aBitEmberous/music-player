import { db } from "@/lib/db";
import { album, song } from "@/db/schema";
import { getAllSongs } from "@/lib/fetchers/songs";
import { eq } from "drizzle-orm";
import { mapRecordToAppFormat } from "@/lib/helpers";

export async function getAlbumsFromSongs() {
    const data = await db
        .selectDistinct({
            album: song.album,
            thumbnail_uri: song.thumbnail_uri,
        })
        .from(song)
        .groupBy(song.album);

    return data;
}

export async function generateAlbumData() {
    const data = await getAlbumsFromSongs();

    // reset current album data
    await db.delete(album);

    for (const a of data) {
        await db.insert(album).values({
            name: a.album,
            thumbnail_uri: a.thumbnail_uri,
        });
    }

    return;
}

export async function getAllAlbums() {
    return db.select().from(album);
}

export function getAlbum(id: number) {
    return db.select().from(album).where(eq(album.id, id)).get();
}

export async function getAlbumSongs(album_name: string) {
    const data = await db.select().from(song).where(eq(song.album, album_name));
    return data.map((d) => mapRecordToAppFormat(d));
}
