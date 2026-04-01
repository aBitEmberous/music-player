import {
    SafeAreaView,
    withSafeAreaInsets,
} from "react-native-safe-area-context";
import { ThemedText } from "@/components/themed-text";
import { useMusicStore } from "@/hooks/data/useMusicStore";
import { Song } from "@/components/song";
import SafeAreaViewWeb from "react-native-screens/src/components/safe-area/SafeAreaView.web";
import { Header } from "@/components/header";
import { ScrollView, View } from "react-native";

export default function AllSongs() {
    const songs = useMusicStore((state) => state.songs);
    console.log(songs.length);
    return (
        <SafeAreaView className={"w-auto"}>
            <Header>
                <ThemedText type={"title"}>All Songs</ThemedText>
            </Header>
            <ScrollView className={"h-dvh"}>
                <View className={"flex flex-col gap-2 p-4 w-full"}>
                    {songs.map((s) => (
                        <Song song={s} key={s.uri} />
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
