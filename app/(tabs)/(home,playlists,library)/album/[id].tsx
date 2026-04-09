import { Link, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "@/components/header";
import { ThemedText } from "@/components/themed-text";
import useSWR from "swr";
import { getAlbum, getAlbumSongs } from "@/lib/fetchers/albums";
import { ScrollView, View } from "react-native";
import { Song } from "@/components/song";
import { Image } from "expo-image";
import { AlbumArt } from "@/components/library/album-art";
import { PlaySongList } from "@/components/play-song-list";
import { THUMBNAIL_PATH } from "@/lib/constants";
import { PlaylistShuffle } from "@/components/playlist-shuffle";
import { getFirstArtist } from "@/lib/utils";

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
        <ScrollView contentContainerClassName={"gap-2 pb-16 p-4"}>
            <View
                className={"flex flex-col w-full items-center"}
                style={{ flex: 1 }}
            >
                <AlbumArt source={THUMBNAIL_PATH + thumbnail_uri} />
            </View>

            <View className={"flex flex-row justify-center"}>
                <View className={" w-full pl-4 pr-4"}>
                    <ThemedText
                        type={"subtitle"}
                        className={"line-clamp-1 text-center"}
                    >
                        {album_name}
                    </ThemedText>
                    <Link
                        href={`/artist/${getFirstArtist((data.length > 0 && data[0].metaData.artist) || "")}`}
                    >
                        <ThemedText
                            type={"default"}
                            className={"line-clamp-1 text-center"}
                        >
                            {data.length > 0 && data[0].metaData.artist}
                        </ThemedText>
                    </Link>
                </View>
            </View>
            <View
                className={
                    " mb-8 flex flex-row justify-start items-center w-full gap-4"
                }
            >
                <PlaySongList songList={data} />
                <PlaylistShuffle songList={data} />
            </View>

            <View className={"flex flex-col gap-2"}>
                {data.map((d, i) => (
                    <Song
                        song={d}
                        key={d.uri}
                        songList={data}
                        currentSongIndex={i}
                    />
                ))}
            </View>
        </ScrollView>
    );
}
