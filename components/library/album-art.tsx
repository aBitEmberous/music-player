import { View } from "react-native";
import { Image } from "expo-image";

export function AlbumArt(props: { source: string | null | undefined }) {
    return (
        <View className={"overflow-hidden rounded-md"}>
            <Image
                source={props.source}
                style={{ width: 16 * 16, height: 16 * 16 }}
            />
        </View>
    );
}
