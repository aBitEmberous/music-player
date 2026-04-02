import { MusicFile, MusicFileData } from "@/lib/music-file";
import { db } from "@/lib/db";
import { song } from "@/db/schema";
import { Directory, Paths } from "expo-file-system";
import { eq } from "drizzle-orm";

export async function getAllSongs() {
    const data = await db.select().from(song);

    return data.map(
        (d) =>
            ({
                uri: d.song_uri,
                metaData: {
                    title: d.title,
                    artist: d.artist,
                    album: d.album,
                    genre: d.genre,
                    picture: {
                        description: d.thumbnail_description,
                        uri: d.thumbnail_uri,
                    },
                },
            }) as MusicFileData,
    );
}

export async function updateSongLibrary() {
    const dir = new Directory(Paths.document, "songs");
    const results = dir.list();

    for (const res of results) {
        if (res instanceof Directory) continue;
        const data = await MusicFile.fromUri(res.uri);

        const existingRecord = db
            .select()
            .from(song)
            .where(eq(song.song_uri, data.uri))
            .get();
        if (!existingRecord) {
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
}
