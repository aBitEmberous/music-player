import { Button } from "@/components/ui/button";
import { ThemedText } from "@/components/themed-text";
import { View } from "react-native";

import { Directory, File, Paths } from "expo-file-system";

import * as DocumentPicker from "expo-document-picker";

export function Import() {
    async function handlePick() {
        const result = await DocumentPicker.getDocumentAsync({
            multiple: true,
        });

        if (result.assets == null) return;

        const songDir = new Directory(Paths.document, "songs");
        songDir.create({ idempotent: true });

        for (const asset of result.assets) {
            const file = new File(asset.uri);
            file.move(songDir);
        }
    }
    return (
        <View>
            <Button onPress={() => handlePick()}>
                <ThemedText>Import</ThemedText>
            </Button>
        </View>
    );
}
