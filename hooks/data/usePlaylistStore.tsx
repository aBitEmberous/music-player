import { create } from "zustand";
import { MusicFile } from "@/lib/music-file";
import { createJSONStorage, persist } from "zustand/middleware";
import { storage } from "@/lib/storage";

export interface Playlist {
    name: string;
    id: string;
    list: MusicFile[];
}

interface PlaylistStore {
    playlists: Playlist[];
    createPlaylist: (name: string, list: MusicFile[]) => void;
    deletePlaylist: (id: string) => void;
    addToPlaylist: (id: string, file: MusicFile) => void;
    removeFromPlayList?: (id: string, file: MusicFile) => void;
}

export const usePlaylistStore = create<PlaylistStore>()(
    persist(
        (set) => ({
            playlists: [],
            createPlaylist: (name: string, list: MusicFile[]) =>
                set((state) => ({
                    playlists: [
                        ...state.playlists,
                        {
                            name: "test",
                            list: [],
                            id: (Math.random() * 1000).toString(),
                        },
                    ],
                })),
            deletePlaylist: (id: string) =>
                set((state) => ({
                    playlists: state.playlists.filter((p) => p.id !== id),
                })),
            addToPlaylist: (id: string, file: MusicFile) =>
                set((state) => {
                    const list = state.playlists.find((p) => p.id === id);
                    const index = state.playlists.findIndex((p) => p.id === id);
                    if (!list) return {};

                    list.list.push(file);
                    state.playlists[index] = list;

                    return { playlists: state.playlists };
                }),
        }),
        {
            name: "playlists",
            storage: createJSONStorage(() => storage),
        },
    ),
);
