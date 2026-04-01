import { create, createStore } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { storage } from "@/lib/storage";

import { MusicFile, MusicFileData } from "@/lib/music-file";

import { Directory, Paths } from "expo-file-system";

interface MusicStore {
    songs: MusicFileData[];
    addSong: (uri: string) => void;
    deleteSong: (uri: string) => void;
    clearLibrary?: () => void;
    refreshLibrary: () => void;
}

export const useMusicStore = create<MusicStore>()(
    persist(
        (set, get) => ({
            songs: [],
            addSong: async (uri: string) => {
                const data = await MusicFile.fromUri(uri);

                return set((state) => ({
                    songs: [...state.songs, data],
                }));
            },
            deleteSong: (uri: string) =>
                set((state) => ({
                    songs: state.songs.filter((s) => s.uri !== uri),
                })),

            // clearLibrary: () =>
            //     set((state) => ({
            //         songs: [],
            //     })),

            refreshLibrary: async () => {
                const dir = new Directory(Paths.document, "songs");
                const results = dir.list();

                const songList: MusicFileData[] = [];

                for (const res of results) {
                    if (res instanceof Directory) continue;

                    //@ts-ignore
                    songList.push(await MusicFile.fromUri(res.uri));
                }

                set({
                    songs: [...songList],
                });
                console.log(songList);
            },
        }),
        {
            name: "songs",
            storage: createJSONStorage(() => storage),
        },
    ),
);
