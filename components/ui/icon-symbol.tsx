// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight, SymbolViewProps } from "expo-symbols";
import { IconSymbol as IOSIcon } from "@/components/ui/icon-symbol.ios";
import { ComponentProps } from "react";
import {
    OpaqueColorValue,
    Platform,
    type StyleProp,
    type TextStyle,
} from "react-native";

type IconMapping = Record<
    //@ts-ignore
    SymbolViewProps["name"],
    ComponentProps<typeof MaterialIcons>["name"]
>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
    "house.fill": "home",
    "paperplane.fill": "send",
    "chevron.left.forwardslash.chevron.right": "code",
    "chevron.right": "chevron-right",
    "chevron.left": "chevron-left",
    "pause.fill": "pause",
    "play.fill": "play-arrow",
    "forward.fill": "fast-forward",
    "backward.fill": "fast-rewind",
    repeat: "loop",
    "list.dash": "playlist-play",
    "captions.bubble.fill": "lyrics",
    ellipsis: "menu",
    "music.note.list": "library-music",
    shuffle: "shuffle",
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
    name,
    size = 24,
    color,
    style,
}: {
    name: IconSymbolName;
    size?: number;
    color: string | OpaqueColorValue;
    style?: StyleProp<TextStyle>;
    weight?: SymbolWeight;
}) {
    return (
        <>
            <MaterialIcons
                color={color}
                size={size}
                //@ts-ignore
                name={MAPPING[name]}
            />
        </>
    );
}
