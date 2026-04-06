import { usePlayerContext } from "@/context/playerContext";
import { MusicFile } from "@/lib/music-file";
import { usePlayerStore } from "@/hooks/data/usePlayerStore";

export function useCurrentSongMetadata() {
    const currentSong = usePlayerStore((state) => state.currentSong);

    return currentSong?.metaData;
}
