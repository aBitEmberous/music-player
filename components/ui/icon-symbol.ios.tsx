import { SymbolView, SymbolViewProps, SymbolWeight } from "expo-symbols";
import { StyleProp, ViewStyle } from "react-native";
import { TinyColor } from "@ctrl/tinycolor";

export function IconSymbol({
    name,
    size = 24,
    color,
    style,
    weight = "regular",
}: {
    name: SymbolViewProps["name"];
    size?: number;
    color: string;
    style?: StyleProp<ViewStyle>;
    weight?: SymbolWeight;
}) {
    return (
        <SymbolView
            weight={weight}
            tintColor={new TinyColor(color).toRgbString()}
            resizeMode="scaleAspectFit"
            name={name}
            style={[
                {
                    width: size,
                    height: size,
                },
                style,
            ]}
        />
    );
}
