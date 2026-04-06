import { MusicFile, MusicFileData } from "@/lib/music-file";
import { db } from "@/lib/db";
import { song } from "@/db/schema";
import { Directory, Paths } from "expo-file-system";
import { eq } from "drizzle-orm";
import { getAlbumsFromSongs } from "@/lib/fetchers/albums";
import { mapRecordToAppFormat } from "@/lib/helpers";
import { SONGS_PATH, THUMBNAIL_PATH } from "@/lib/constants";

export function doesSongExist(uri: string) {
    uri = uri.replace(SONGS_PATH, "");
    return (
        db
            .select({ id: song.id })
            .from(song)
            .where(eq(song.song_uri, uri))
            .get() != undefined
    );
}

export async function getAllSongs() {
    const data = await db.select().from(song);

    return data.map((d) => mapRecordToAppFormat(d));
}

export async function updateSongLibrary() {
    const dir = new Directory(SONGS_PATH);
    dir.create({ idempotent: true });
    const results = dir.list();

    for (const res of results) {
        if (res instanceof Directory) continue;
        const data = await MusicFile.fromUri(res.uri);

        if (!data) continue;

        await db.insert(song).values({
            title: data.metaData.title || "Unknown",
            artist: data.metaData.artist || "Unknown Artist",
            album: data.metaData.album || "Unknown",
            genre: data.metaData.genre,
            thumbnail_description: data.metaData.picture?.description,
            thumbnail_uri: data.metaData.picture?.uri.replace(
                THUMBNAIL_PATH,
                "",
            ),
            song_uri: data.uri.replace(SONGS_PATH, ""),
        });
    }
}
