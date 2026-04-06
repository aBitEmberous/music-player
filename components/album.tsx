import { View } from "react-native";
import { Image } from "expo-image";
import { ThemedText } from "@/components/themed-text";
import { Link } from "expo-router";
import { THUMBNAIL_PATH } from "@/lib/constants";

interface AlbumProps {
    album: {
        id: number;
        name: string;
        thumbnail_uri: string | undefined | null;
    };
}

export function Album({ album }: AlbumProps) {
    return (
        <View className={"overflow-hidden w-[47%] items-center gap-2"}>
            <View className={"overflow-hidden w-full rounded-md aspect-square"}>
                <Link href={`/album/${album.id}`}>
                    <Image
                        source={THUMBNAIL_PATH + album.thumbnail_uri!}
                        className={"rounded-md"}
                        style={{ width: "100%", height: "100%" }}
                    />
                </Link>
            </View>
            <View className={"pl-2 pr-2"}>
                <ThemedText className={"line-clamp-1"}>{album.name}</ThemedText>
            </View>
        </View>
    );
}
