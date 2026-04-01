import { usePlayerContext } from "@/context/playerContext";
import { MusicFile } from "@/lib/music-file";

export function useCurrentSongMetadata() {
    const { player } = usePlayerContext();

    return player.sources[player.currentIndex] !== undefined
        ? MusicFile.retrieveMetaData(player.sources[player.currentIndex].name!)
        : undefined;
}
