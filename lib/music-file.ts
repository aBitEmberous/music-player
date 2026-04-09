import MusicInfo from "expo-music-info-2/MusicInfo";
import { MusicMetadata } from "@/types";

import { Directory, File, Paths } from "expo-file-system";
import { doesSongExist } from "@/lib/fetchers/songs";

export interface MusicFileData {
    uri: string;
    metaData: MusicMetadata;
}

export class MusicFile {
    public uri!: string;
    public metaData!: MusicMetadata;

    constructor(initData: Partial<MusicFile>) {
        if (initData) {
            Object.assign(this, initData);
        }
    }

    public embedMetaData() {
        return JSON.stringify(this.metaData);
    }

    public serialize() {
        return JSON.stringify(this);
    }

    public toData() {
        return {
            uri: this.uri,
            metaData: this.metaData,
        } satisfies MusicFileData;
    }

    static fromStorage(data: string) {
        return new MusicFile(JSON.parse(data));
    }

    static async fromUri(uri: string) {
        const pre = Date.now();

        if (doesSongExist(uri)) return;
        // @ts-ignore - Library's types fucking suck :(
        const data = await MusicInfo.getMusicInfoAsync(uri, {
            title: true,
            artist: true,
            album: true,
            genre: true,
            picture: true,
        });

        const post = Date.now();
        console.log(post - pre);
        console.log(data.title);

        if (!data) {
            throw new Error(`File ${uri} could not be parsed`);
        }

        const dir = new Directory(Paths.document, "thumbnails");
        dir.create({ idempotent: true });
        const thumbPath = `${data.title}-${data.artist.substring(0, 32)}.jpg`
            .replace(/[^a-z0-9áéíóúñü \.,_]/gim, "")
            .trim();
        const thumbnailFile = new File(dir, thumbPath);
        thumbnailFile.create({ overwrite: true });

        thumbnailFile.write(
            data.picture.pictureData.split("data:image/png;base64,")[1],
            {
                encoding: "base64",
            },
        );

        return {
            uri: uri,
            metaData: {
                title: data.title,
                artist: data.artist,
                album: data.album,
                genre: data.genre,
                picture: {
                    description: data.picture.description,
                    uri: thumbnailFile.uri,
                },
            },
        } as MusicFileData;
    }

    static retrieveMetaData(data: string) {
        try {
            return JSON.parse(data) as MusicMetadata;
        } catch {
            return undefined;
        }
    }
}
