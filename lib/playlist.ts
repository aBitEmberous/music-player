import { MusicFile } from "@/lib/music-file";
import { randomBytes } from "node:crypto";

export class Playlist {
    public name!: string;
    public id!: string;

    private list: MusicFile[] = [];

    constructor(name: string, list: MusicFile[] = []) {
        this.name = name;
        this.list = list;
        this.id = randomBytes(36).toString("hex");
    }
}
