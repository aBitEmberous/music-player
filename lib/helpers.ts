import { song } from "@/db/schema";
import { MusicFileData } from "@/lib/music-file";

export function mapRecordToAppFormat(d: typeof song.$inferSelect) {
    return {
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
    } as MusicFileData;
}
