import { View, StyleSheet, ScrollView } from "react-native";
import { Link } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { SafeAreaView } from "react-native-safe-area-context";
import { Import } from "@/components/import_test/import";
import { Button } from "@/components/ui/button";
import { storage } from "@/lib/storage";
import { updateSongLibrary } from "@/lib/fetchers/songs";

export default function Home() {
    return (
        <SafeAreaView style={styles.container} className={"bg-background"}>
            <ScrollView style={styles.content}>
                <Link href={"/test"}>
                    <Link.Trigger>
                        <ThemedText>Home</ThemedText>
                    </Link.Trigger>
                </Link>

                <Import />

                <Button onPress={updateSongLibrary}>
                    <ThemedText>Reload</ThemedText>
                </Button>

                <Link href={"/all-songs"}>
                    <Link.Trigger>
                        <ThemedText>All Songs</ThemedText>
                    </Link.Trigger>
                </Link>

                <View className={" mb-8 md:mb-20"} />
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
