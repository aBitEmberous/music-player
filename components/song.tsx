import { MusicFile, MusicFileData } from "@/lib/music-file";
import { Button, View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { HapticTab } from "@/components/haptic-tab";
import { usePlayerContext } from "@/context/playerContext";
import { Image } from "expo-image";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { SONGS_PATH, THUMBNAIL_PATH } from "@/lib/constants";
import { usePlayerStore } from "@/hooks/data/usePlayerStore";
import { useCurrentSongMetadata } from "@/hooks/useCurrentSongMetadata";
import { THEME } from "@/lib/theme";

interface SongProps {
    song: MusicFileData;
    songList?: MusicFileData[];
    currentSongIndex?: number;
}

export function Song({ song, songList, currentSongIndex }: SongProps) {
    const replaceQueue = usePlayerStore((state) => state.replaceQueue);
    const color = useThemeColor({}, "foreground");

    const currentSong = useCurrentSongMetadata();

    const isCurrentSong =
        currentSong?.title === song.metaData.title &&
        currentSong?.artist === song.metaData.artist;

    function handlePlay() {
        if (songList) {
            replaceQueue(songList, currentSongIndex ?? 0);
        } else {
            replaceQueue([song], 0);
        }
    }

    return (
        <HapticTab onPress={handlePlay}>
            <View
                className={
                    "flex flex-row gap-2 items-center justify-between overflow-hidden w-max-full"
                }
            >
                <View className={"flex flex-row gap-4"}>
                    <View className={"rounded-md overflow-hidden"}>
                        <Image
                            source={
                                THUMBNAIL_PATH + song.metaData?.picture?.uri
                            }
                            className={"w-14 h-14 rounded-md"}
                            style={{ width: 48, height: 48 }}
                        />
                    </View>

                    <View className={"w-[75%]"}>
                        <ThemedText
                            type="default"
                            lightColor={
                                isCurrentSong ? THEME.light.primary! : undefined
                            }
                            darkColor={
                                isCurrentSong ? THEME.dark.primary! : undefined
                            }
                            className={"font-bold line-clamp-1"}
                        >
                            {song.metaData?.title || "Unknown song"}
                        </ThemedText>
                        <ThemedText className={"line-clamp-1"}>
                            {song.metaData?.artist || "Unknown Artist"}
                        </ThemedText>
                    </View>
                </View>

                <View className={"flex items-center"}>
                    <HapticTab>
                        <IconSymbol name={"ellipsis"} color={color} size={24} />
                    </HapticTab>
                </View>
            </View>
        </HapticTab>
    );
}
