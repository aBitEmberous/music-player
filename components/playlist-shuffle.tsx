import { useThemeColor } from "@/hooks/use-theme-color";
import { Button } from "@/components/ui/button";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { usePlayerStore } from "@/hooks/data/usePlayerStore";
import { MusicFileData } from "@/lib/music-file";

interface PlaylistShuffleProps {
    songList: MusicFileData[];
}

export function PlaylistShuffle({ songList }: PlaylistShuffleProps) {
    const replaceQueue = usePlayerStore((state) => state.replaceQueue);
    const color = useThemeColor({}, "foreground");

    function handleClick() {
        replaceQueue(
            songList.sort((s) => Math.random() - Math.random()),
            0,
        );
    }
    return (
        <Button
            className={
                "p-6 rounded-full grow gap-2 flex flex-row justify-center w-auto"
            }
            variant={"secondary"}
            onPress={handleClick}
        >
            <IconSymbol name={"shuffle"} color={color} />
        </Button>
    );
}
