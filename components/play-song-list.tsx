import { MusicFileData } from "@/lib/music-file";
import { usePlayerStore } from "@/hooks/data/usePlayerStore";
import { Button } from "@/components/ui/button";
import { useThemeColor } from "@/hooks/use-theme-color";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/themed-text";

interface PlaySongListProps {
    songList: MusicFileData[];
}

export function PlaySongList({ songList }: PlaySongListProps) {
    const replaceQueue = usePlayerStore((state) => state.replaceQueue);
    const color = useThemeColor({}, "foreground");

    function handleClick() {
        replaceQueue(songList, 0);
    }
    return (
        <Button
            className={
                "p-6 rounded-full grow gap-2 flex flex-row justify-center w-auto"
            }
            variant={"secondary"}
            onPress={handleClick}
        >
            <IconSymbol name={"play.fill"} color={color} />
        </Button>
    );
}
