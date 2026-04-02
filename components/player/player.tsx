import { usePlayerContext } from "@/context/playerContext";
import { ThemedView } from "@/components/themed-view";
import { StyleSheet, View } from "react-native";
import { useAudioPlaylistStatus } from "expo-audio";
import { ThemedText } from "@/components/themed-text";
import { PlayerControls } from "@/components/player/playerControls";
import { CurrentTrack } from "@/components/player/currentTrack";

export function Player() {
    const { player } = usePlayerContext();
    const status = useAudioPlaylistStatus(player);

    return (
        <View
            style={styles.container}
            className={"p-4 absolute top-[-5.5rem] left-0 right-0"}
        >
            <ThemedView
                colorName={"accent"}
                className={
                    "p-2 rounded-xl w-full h-auto flex flex-row overflow-hidden items-center"
                }
            >
                <CurrentTrack />
                <PlayerControls />
            </ThemedView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        // height: 50,
        width: "auto",
    },
});
