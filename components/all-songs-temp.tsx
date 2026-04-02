import { Song } from "@/components/song";
import { ScrollView, View } from "react-native";
import useSWR from "swr";
import { getAllSongs } from "@/lib/fetchers/songs";
import { useAllSongs } from "@/hooks/data/songs/useAllSongs";

export function AllSongsTemp() {
    const { data: songs } = useAllSongs();

    if (!songs) return <></>;

    return (
        <ScrollView className={"h-dvh"}>
            <View className={"flex flex-col gap-2 p-4 w-full"}>
                {songs!.map((s) => (
                    <Song song={s} key={s.uri} />
                ))}
            </View>
        </ScrollView>
    );
}
