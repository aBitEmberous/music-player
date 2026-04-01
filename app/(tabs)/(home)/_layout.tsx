import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import "react-native-reanimated";

export default function FeedLayout() {
    return (
        <Stack screenOptions={{ headerShown: false, headerTitle: "" }}>
            <Stack.Screen name={"index"} options={{ headerShown: false }} />
        </Stack>
    );
}
