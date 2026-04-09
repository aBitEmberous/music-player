import { create, createStore } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { storage } from "@/lib/storage";

import { MusicFileData } from "@/lib/music-file";

interface PlayerStore {
    queue: MusicFileData[];
    currentSongIndex: number;
    currentSong?: MusicFileData;
    loopMode: "none" | "queue" | "one";
    playbackActive: boolean;

    addToQueue: (song: MusicFileData, position?: number) => void;
    removeFromQueue: (index: number) => void;
    clearQueue: () => void;
    replaceQueue: (song: MusicFileData[], startIndex?: number) => void;
    previousSong: () => void;
    nextSong: () => void;
    setSongIndex: (index: number) => void;
    repeatCurrentSong: () => void;

    startPlayback: () => void;
    stopPlayback: () => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
    queue: [],
    currentSongIndex: 0,
    loopMode: "none",
    currentSong: undefined,
    playbackActive: false,

    addToQueue: (song, position = undefined) =>
        set((state) => {
            if (position && position >= 0) {
                return {
                    queue: state.queue.toSpliced(position, 0, song),
                };
            } else {
                return {
                    queue: [...state.queue, song],
                };
            }
        }),
    removeFromQueue: (index) =>
        set((state) => ({
            queue: state.queue.filter((q, i) => i !== index),
        })),

    clearQueue: () =>
        set((state) => ({
            queue: [],
        })),

    replaceQueue: (songs: MusicFileData[], startIndex: number = 0) =>
        set((state) => ({
            queue: songs,
            currentSongIndex: startIndex,
            currentSong: songs[startIndex],
        })),

    previousSong: () =>
        set((state) => ({
            currentSongIndex: state.currentSongIndex - 1,
            currentSong: state.queue[state.currentSongIndex - 1],
        })),
    nextSong: () =>
        set((state) => ({
            currentSongIndex: state.currentSongIndex + 1,
            currentSong: state.queue[state.currentSongIndex + 1],
        })),
    setSongIndex: (index: number) =>
        set((state) => ({
            currentSongIndex: index,
            currentSong: state.queue[index],
        })),
    repeatCurrentSong: () =>
        set((state) => ({
            currentSongIndex: state.currentSongIndex,
            currentSong: state.currentSong,
        })),

    startPlayback: () =>
        set((state) => ({
            playbackActive: true,
        })),
    stopPlayback: () =>
        set((state) => ({
            playbackActive: false,
        })),
}));
