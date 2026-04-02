import { View, StyleSheet, ScrollView } from "react-native";
import { Link } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "@/components/header";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { LibraryLink } from "@/components/library/library-link";
import React from "react";

export default function Library() {
    const color = useThemeColor({}, "primary");

    return (
        <SafeAreaView style={styles.container} className={"bg-background"}>
            <Header showBack={false}>
                <ThemedText type={"title"}>Library</ThemedText>
            </Header>
            <ScrollView style={styles.content}>
                <LibraryLink href={"/playlists"} title={"Playlist"}>
                    <IconSymbol size={28} name="list.dash" color={color} />
                </LibraryLink>
                <LibraryLink href={"/albums"} title={"Albums"}>
                    <IconSymbol
                        size={28}
                        name="music.note.list"
                        color={color}
                    />
                </LibraryLink>
                <LibraryLink href={"/all-songs"} title={"All Songs"}>
                    <IconSymbol
                        size={28}
                        name="music.note.list"
                        color={color}
                    />
                </LibraryLink>
                <View className={"mb-8 md:mb-20"} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        paddingLeft: 16,
        paddingRight: 16,
        overflowY: "scroll",
    },
    scroll: {
        marginBlock: 16,
    },
});
