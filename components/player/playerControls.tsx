import { usePlayerContext } from "@/context/playerContext";
import { useAudioPlaylistStatus } from "expo-audio";
import { StyleSheet, View } from "react-native";
import { Button } from "@/components/ui/button";
import { SymbolView } from "expo-symbols";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";

export function PlayerControls() {
    const { player } = usePlayerContext();
    const status = useAudioPlaylistStatus(player);
    const color = useThemeColor({}, "foreground");

    return (
        <View style={styles.container} className={"gap-2"}>
            <Button
                size={"sm"}
                variant={"ghost"}
                className={"aspect-square p-0"}
                onPress={() =>
                    status.playing ? player.pause() : player.play()
                }
            >
                {status.playing ? (
                    <IconSymbol size={32} color={color} name={"pause"} />
                ) : (
                    <IconSymbol size={32} color={color} name={"play"} />
                )}
            </Button>
            <Button
                size={"sm"}
                variant={"ghost"}
                className={"aspect-square p-0"}
            >
                <IconSymbol name={"forward"} color={color} size={32} />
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
