import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { PortalHost } from "@rn-primitives/portal";
import "../global.css";
import { PlayerContextProvider } from "@/context/playerContext";
import { PlayerFullscreen } from "@/components/player/fullscreen/player-fullscreen";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { db } from "@/lib/db";
import migrations from "../drizzle/migrations";

export const unstable_settings = {
    anchor: "(tabs)",
};

export default function RootLayout() {
    const { success, error } = useMigrations(db, migrations);
    const colorScheme = useColorScheme();

    console.log(success, error);
    return (
        <ThemeProvider
            value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
            <PlayerContextProvider>
                <GestureHandlerRootView>
                    <BottomSheetModalProvider>
                        <Stack>
                            <Stack.Screen
                                name="(tabs)"
                                options={{ headerShown: false }}
                            />
                            <Stack.Screen
                                name="modal"
                                options={{
                                    presentation: "modal",
                                    title: "Modal",
                                }}
                            />
                            <Stack.Screen
                                name="player"
                                options={{
                                    headerShown: false,
                                    presentation: "modal",
                                    gestureEnabled: true,
                                    gestureDirection: "vertical",
                                }}
                            />
                        </Stack>
                        <PortalHost />
                        <PlayerFullscreen />
                    </BottomSheetModalProvider>
                </GestureHandlerRootView>
            </PlayerContextProvider>
        </ThemeProvider>
    );
}
