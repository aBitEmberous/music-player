import {
    SafeAreaView,
    withSafeAreaInsets,
} from "react-native-safe-area-context";
import { ThemedText } from "@/components/themed-text";
import { Header } from "@/components/header";
import React, { Suspense } from "react";
import { useAllSongs } from "@/hooks/data/songs/useAllSongs";
import { ScrollView, View } from "react-native";
import { Song } from "@/components/song";

export default function AllSongs() {
    const { data: songs } = useAllSongs();

    return (
        <SafeAreaView className={"w-auto"}>
            <Header>
                <ThemedText type={"title"}>All Songs</ThemedText>
            </Header>
            <ScrollView contentContainerClassName={"gap-2 pb-32 p-4"}>
                {songs &&
                    songs!.map((s, i) => (
                        <Song
                            song={s}
                            key={s.uri}
                            songList={songs}
                            currentSongIndex={i}
                        />
                    ))}
            </ScrollView>
        </SafeAreaView>
    );
}
