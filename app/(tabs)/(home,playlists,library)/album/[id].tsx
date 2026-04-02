import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "@/components/header";
import { ThemedText } from "@/components/themed-text";
import useSWR from "swr";
import { getAlbum, getAlbumSongs } from "@/lib/fetchers/albums";
import { ScrollView, View } from "react-native";
import { Song } from "@/components/song";
import { Image } from "expo-image";

export default function AlbumPage() {
    const { id } = useLocalSearchParams();

    const { data } = useSWR(`album_${id}`, () => getAlbum(Number(id)));

    return (
        <SafeAreaView className={"w-auto"}>
            <View className={"relative"}>
                <Header absolute={true}></Header>
            </View>

            <AlbumPageInner
                album_name={data?.name!}
                thumbnail_uri={data?.thumbnail_uri}
            />
        </SafeAreaView>
    );
}

interface AlbumPageInnerProps {
    album_name: string;
    thumbnail_uri?: string | null;
}

function AlbumPageInner({ album_name, thumbnail_uri }: AlbumPageInnerProps) {
    const { data } = useSWR(`album_songs_${album_name}`, () =>
        getAlbumSongs(album_name),
    );

    if (!data) return;

    return (
        <ScrollView contentContainerClassName={"gap-3 pb-32 p-4"}>
            <View
                className={"flex flex-col w-full items-center"}
                style={{ flex: 1 }}
            >
                <View className={"overflow-hidden rounded-md"}>
                    <Image
                        source={thumbnail_uri}
                        style={{ width: 16 * 16, height: 16 * 16 }}
                    />
                </View>
            </View>

            <View className={"flex flex-row justify-center mb-8"}>
                <View className={" w-full pl-4 pr-4"}>
                    <ThemedText
                        type={"subtitle"}
                        className={"line-clamp-1 text-center"}
                    >
                        {album_name}
                    </ThemedText>
                    <ThemedText
                        type={"default"}
                        className={"line-clamp-1 text-center"}
                    >
                        {data && data[0].metaData.artist}
                    </ThemedText>
                </View>
            </View>
            {data.map((d) => (
                <Song song={d} key={d.uri} />
            ))}
        </ScrollView>
    );
}
