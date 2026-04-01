import { View, type ViewProps } from "react-native";

import { useThemeColor } from "@/hooks/use-theme-color";

export type ThemedViewProps = ViewProps & {
    lightColor?: string;
    darkColor?: string;
    colorName?: string;
};

export function ThemedView({
    style,
    lightColor,
    darkColor,
    colorName,
    ...otherProps
}: ThemedViewProps) {
    const backgroundColor = useThemeColor(
        { light: lightColor, dark: darkColor },
        colorName || "background",
    );

    return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
