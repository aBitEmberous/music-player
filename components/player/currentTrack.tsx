import { usePlayerContext } from "@/context/playerContext";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { Button } from "@/components/ui/button";
import { useAudioPlaylistStatus } from "expo-audio";
import { MusicMetadata } from "@/types";
import { MusicFile } from "@/lib/music-file";
import { Image } from "expo-image";
import { useCurrentSongMetadata } from "@/hooks/useCurrentSongMetadata";

export function CurrentTrack() {
    const { player, setShowFullscreenPlayer } = usePlayerContext();
    const status = useAudioPlaylistStatus(player);
    const metaData = useCurrentSongMetadata();

    return (
        <View style={styles.container}>
            <Button
                className={"p-0 m-0 bg-unset active:bg-unset hover:bg-unset"}
                variant={"ghost"}
                onPress={() => setShowFullscreenPlayer(true)}
            >
                <View style={styles.content} className={"gap-4"}>
                    <Image
                        source={metaData?.picture?.uri}
                        className={"w-8 h-8"}
                        style={{ width: 32, height: 32 }}
                    />
                    <ThemedText className={"line-clamp-1 w-[80%]"}>
                        {metaData?.title}
                    </ThemedText>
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
