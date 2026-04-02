import { MusicFile, MusicFileData } from "@/lib/music-file";
import { Button, View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { HapticTab } from "@/components/haptic-tab";
import { usePlayerContext } from "@/context/playerContext";
import { Image } from "expo-image";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";

interface SongProps {
    song: MusicFileData;
}

export function Song({ song }: SongProps) {
    const { player } = usePlayerContext();
    const color = useThemeColor({}, "foreground");

    function handlePlay() {
        player.clear();
        player.add({
            uri: song.uri,
            name: JSON.stringify(song.metaData),
        });
        player.play();
    }

    return (
        <HapticTab onPress={handlePlay}>
            <View
                className={
                    "flex flex-row gap-2 items-center justify-between overflow-hidden w-max-full"
                }
            >
                <View className={"flex flex-row gap-4"}>
                    <Image
                        source={song.metaData?.picture?.uri}
                        className={"w-14 h-14 rounded-md"}
                        style={{ width: 48, height: 48 }}
                    />

                    <View className={"w-[75%]"}>
                        <ThemedText
                            type="default"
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
