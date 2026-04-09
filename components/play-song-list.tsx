import { MusicFileData } from "@/lib/music-file";
import { usePlayerStore } from "@/hooks/data/usePlayerStore";
import { Button } from "@/components/ui/button";
import { useThemeColor } from "@/hooks/use-theme-color";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/themed-text";
import { Text } from "react-native";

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
                "rounded-full grow gap-2 flex flex-row justify-center h-min"
            }
            variant={"secondary"}
            onPress={handleClick}
        >
            <IconSymbol name={"play.fill"} color={color} size={32} />
        </Button>
    );
}
