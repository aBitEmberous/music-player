import { View, StyleSheet, ScrollView } from "react-native";
import { Link } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { SafeAreaView } from "react-native-safe-area-context";
import { Import } from "@/components/import_test/import";
import { Button } from "@/components/ui/button";
import { reloadLibrary } from "@/lib/library";
import { usePlayerContext } from "@/context/playerContext";
import { usePlayerStore } from "@/hooks/data/usePlayerStore";

export default function Home() {
    const current = usePlayerStore((state) => state.currentSong);
    return (
        <SafeAreaView style={styles.container} className={"bg-background"}>
            <ScrollView style={styles.content}>
                <Import />

                <Button onPress={reloadLibrary}>
                    <ThemedText>Reload</ThemedText>
                </Button>

                <Link href={"/all-songs"}>
                    <Link.Trigger>
                        <ThemedText>All Songs</ThemedText>
                    </Link.Trigger>
                </Link>
                <ThemedText>{JSON.stringify(current, null, 2)}</ThemedText>

                <View className={"mb-8 md:mb-20"} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        paddingLeft: 16,
        paddingRight: 16,
        overflowY: "scroll",
    },
    scroll: {
        marginBlock: 16,
    },
});
