import { usePlayerContext } from "@/context/playerContext";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { Button } from "@/components/ui/button";
import { useAudioPlayer, useAudioPlaylistStatus } from "expo-audio";
import { MusicMetadata } from "@/types";
import { MusicFile } from "@/lib/music-file";
import { Image } from "expo-image";
import { useCurrentSongMetadata } from "@/hooks/useCurrentSongMetadata";
import { THUMBNAIL_PATH } from "@/lib/constants";

export function CurrentTrack() {
    const { player, setShowFullscreenPlayer } = usePlayerContext();
    const metaData = useCurrentSongMetadata();

    return (
        <View style={styles.container} className={"relative"}>
            <Button
                className={"p-0 m-0 bg-unset active:bg-unset hover:bg-unset"}
                variant={"ghost"}
                onPress={() => setShowFullscreenPlayer(true)}
            >
                <View style={styles.content} className={"gap-4"}>
                    <View className={"rounded-sm overflow-hidden"}>
                        <Image
                            source={THUMBNAIL_PATH + metaData?.picture?.uri}
                            style={{ width: 36, height: 36 }}
                        />
                    </View>
                    <View className={"w-full flex flex-col gap-0"}>
                        <ThemedText
                            type={"defaultSemiBold"}
                            className={"line-clamp-1 w-[80%]"}
                        >
                            {metaData?.title}
                        </ThemedText>
                        <ThemedText
                            className={"line-clamp-1 w-[80%] text-sm"}
                            style={{ fontSize: 14 }}
                        >
                            {metaData?.artist}
                        </ThemedText>
                    </View>
                </View>
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "75%",
        overflow: "hidden",
        marginLeft: 8,
    },
    content: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        flexWrap: "nowrap",
    },
});
