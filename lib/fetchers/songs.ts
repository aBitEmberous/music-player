import { MusicFile, MusicFileData } from "@/lib/music-file";
import { db } from "@/lib/db";
import { song } from "@/db/schema";
import { Directory, Paths } from "expo-file-system";
import { eq } from "drizzle-orm";
import { getAlbumsFromSongs } from "@/lib/fetchers/albums";
import { mapRecordToAppFormat } from "@/lib/helpers";

export function doesSongExist(uri: string) {
    console.log(uri);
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
    const dir = new Directory(Paths.document, "songs");
    const results = dir.list();

    for (const res of results) {
        if (res instanceof Directory) continue;
        const data = await MusicFile.fromUri(res.uri);

        if (!data) continue;

        console.log("new: " + data.metaData.title);
        await db.insert(song).values({
            title: data.metaData.title || "Unknown",
            artist: data.metaData.artist || "Unknown Artist",
            album: data.metaData.album || "Unknown",
            genre: data.metaData.genre,
            thumbnail_description: data.metaData.picture?.description,
            thumbnail_uri: data.metaData.picture?.uri,
            song_uri: data.uri,
        });
    }
}
