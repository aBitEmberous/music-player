import {
    SafeAreaView,
    withSafeAreaInsets,
} from "react-native-safe-area-context";
import { ThemedText } from "@/components/themed-text";
import { Header } from "@/components/header";
import { AllSongsTemp } from "@/components/all-songs-temp";
import { Suspense } from "react";
import { useAllAlbums } from "@/hooks/data/songs/useAllAlbums";
import { ScrollView, View } from "react-native";
import { Song } from "@/components/song";
import { Album } from "@/components/album";

export default function Albums() {
    return (
        <SafeAreaView className={"w-auto"}>
            <Header>
                <ThemedText type={"title"}>Albums</ThemedText>
            </Header>
            <AlbumsInner />
        </SafeAreaView>
    );
}

function AlbumsInner() {
    const { data } = useAllAlbums();

    if (!data) return;

    return (
        <ScrollView
            contentContainerStyle={{
                flexDirection: "row",
                flexWrap: "wrap",
            }}
            contentContainerClassName={"pl-4 pr-4 justify-between gap-4 pb-32"}
        >
            {data.map((a) => (
                <Album album={a} key={a.id} />
            ))}
        </ScrollView>
    );
}
