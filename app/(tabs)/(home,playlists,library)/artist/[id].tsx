import { useLocalSearchParams } from "expo-router";
import {
    SafeAreaView,
    useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Header } from "@/components/header";
import { ThemedText } from "@/components/themed-text";
import useSWR from "swr";
import { Dimensions, ScrollView, View } from "react-native";
import { getAristSongs, getArtistInfo } from "@/lib/fetchers/artist";
import { Image } from "expo-image";
import { THEME } from "@/lib/theme";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Song } from "@/components/song";
import { THUMBNAIL_PATH } from "@/lib/constants";

export default function ArtistPage() {
    const { id } = useLocalSearchParams();
    const { data, isLoading: isLoadingInfo } = useSWR(`artist_${id}`, () =>
        getArtistInfo(id as string),
    );
    const { data: songs, isLoading: isLoadingSongs } = useSWR(
        `artist_songs_${id}_small`,
        () => getAristSongs(id as string, 5),
    );
    const width = Dimensions.get("window").width;
    const { top } = useSafeAreaInsets();

    if (isLoadingInfo || isLoadingSongs) return;
    return (
        <View className={"relative"}>
            <View className={"z-50"} style={{ top: top }}>
                <Header absolute={true}></Header>
            </View>
            <ScrollView contentContainerClassName={"relative"}>
                <View className={`relative pt-[${top}px]`}>
                    <Image
                        source={
                            data?.strArtistThumb ||
                            (songs &&
                                THUMBNAIL_PATH +
                                    songs[0].metaData?.picture?.uri!)
                        }
                        contentFit={"cover"}
                        style={{
                            width,
                            height: width,
                        }}
                    />

                    <View className={"absolute bottom-4 left-4 z-50"}>
                        <ThemedText
                            type={"title"}
                            lightColor={THEME.dark.foreground}
                            className={"line-clamp-1 "}
                        >
                            {id}
                        </ThemedText>
                    </View>
                </View>

                <View className={"p-4 mb-16"}>
                    <View className={"flex flex-col gap-2"}>
                        <ThemedText type={"subtitle"}>Songs</ThemedText>
                        {songs?.map((s, i) => (
                            <Song
                                song={s}
                                songList={songs}
                                currentSongIndex={i}
                                key={s.uri}
                            />
                        ))}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}
