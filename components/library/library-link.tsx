import { View } from "react-native";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Link } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ReactNode } from "react";

export function LibraryLink(props: {
    title: string;
    href: string;
    children?: ReactNode;
}) {
    const color = useThemeColor({}, "foreground");
    return (
        // @ts-ignore
        <Link href={props.href} className={"pt-2 pb-2"}>
            <View className={"flex flex-row items-end gap-2"}>
                {props.children}
                <ThemedText type={"subtitle"} style={{ fontSize: 24 }}>
                    {props.title}
                </ThemedText>
                <IconSymbol name={"chevron.right"} color={color} size={24} />
            </View>
        </Link>
    );
}
