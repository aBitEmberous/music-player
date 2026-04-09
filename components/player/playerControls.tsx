import { usePlayerContext } from "@/context/playerContext";
import { useAudioPlayerStatus, useAudioPlaylistStatus } from "expo-audio";
import { StyleSheet, View } from "react-native";
import { Button } from "@/components/ui/button";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { usePlayerStore } from "@/hooks/data/usePlayerStore";

export function PlayerControls() {
    const { player, handlePause, handlePlay } = usePlayerContext();
    const next = usePlayerStore((state) => state.nextSong);
    const status = useAudioPlayerStatus(player);

    const color = useThemeColor({}, "foreground");

    return (
        <View style={styles.container} className={"gap-2"}>
            <Button
                size={"sm"}
                variant={"ghost"}
                className={"aspect-square p-0"}
                onPress={() => (status.playing ? handlePause() : handlePlay())}
            >
                {status.playing ? (
                    <IconSymbol size={32} color={color} name={"pause.fill"} />
                ) : (
                    <IconSymbol size={32} color={color} name={"play.fill"} />
                )}
            </Button>
            <Button
                size={"sm"}
                variant={"ghost"}
                className={"aspect-square p-0"}
                onPress={next}
            >
                <IconSymbol name={"forward.fill"} color={color} size={32} />
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexGrow: 1,
        flexDirection: "row",
        width: "25%",
    },
});
