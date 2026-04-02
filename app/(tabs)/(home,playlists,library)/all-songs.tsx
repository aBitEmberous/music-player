import {
    SafeAreaView,
    withSafeAreaInsets,
} from "react-native-safe-area-context";
import { ThemedText } from "@/components/themed-text";
import { Header } from "@/components/header";
import { AllSongsTemp } from "@/components/all-songs-temp";
import { Suspense } from "react";

export default function AllSongs() {
    return (
        <SafeAreaView className={"w-auto"}>
            <Header>
                <ThemedText type={"title"}>All Songs</ThemedText>
            </Header>
            <Suspense>
                <AllSongsTemp />
            </Suspense>
        </SafeAreaView>
    );
}
