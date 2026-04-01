import { View, StyleSheet, ScrollView } from "react-native";
import { Link } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { SafeAreaView } from "react-native-safe-area-context";
import { Import } from "@/components/import_test/import";
import { useMusicStore } from "@/hooks/data/useMusicStore";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { usePlaylistStore } from "@/hooks/data/usePlaylistStore";
import { storage } from "@/lib/storage";

export default function Home() {
    const { refreshLibrary } = useMusicStore();
    const songs = useMusicStore((state) => state.songs);
    const createPlaylist = usePlaylistStore((state) => state.createPlaylist);
    const playlists = usePlaylistStore((state) => state.playlists);

    useEffect(() => {
        useMusicStore.persist.rehydrate();
    }, [useMusicStore.persist.hasHydrated]);

    return (
        <SafeAreaView style={styles.container} className={"bg-background"}>
            <ScrollView style={styles.content}>
                <Link href={"/test"}>
                    <Link.Trigger>
                        <ThemedText>Home</ThemedText>
                    </Link.Trigger>
                </Link>

                <Import />

                <Button onPress={refreshLibrary}>
                    <ThemedText>Reload</ThemedText>
                </Button>

                <Button
                    onPress={async () => {
                        createPlaylist("uwu", []);
                    }}
                >
                    <ThemedText>Create temp list</ThemedText>
                </Button>
                <Button
                    onPress={async () => {
                        console.log(
                            Object.assign({}, await storage.getItem("songs")),
                        );
                    }}
                >
                    <ThemedText>log state</ThemedText>
                </Button>

                <Link href={"/all-songs"}>
                    <Link.Trigger>
                        <ThemedText>All Songs</ThemedText>
                    </Link.Trigger>
                </Link>

                {playlists.map((p) => (
                    <ThemedText key={p.id}>{p.id}</ThemedText>
                ))}

                <ThemedText>{songs.length}</ThemedText>

                <View className={" mb-8 md:mb-20"} />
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
