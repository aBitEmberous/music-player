import { Stack, Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { THEME as Colors } from "@/lib/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Player } from "@/components/player/player";
import { BottomTabBar } from "@react-navigation/bottom-tabs";
import { View } from "react-native";

export default function TabLayout() {
    const colorScheme = useColorScheme();

    return (
        <>
            <Tabs
                screenOptions={{
                    //@ts-ignore
                    tabBarActiveTintColor:
                        Colors[(colorScheme as "light" | "dark") ?? "light"]
                            .primary,
                    headerShown: false,
                    tabBarButton: HapticTab,
                }}
                tabBar={(props) => (
                    <View className={"relative bg-unset"}>
                        <Player />
                        <BottomTabBar {...props} />
                    </View>
                )}
            >
                <Tabs.Screen
                    name="(home)"
                    options={{
                        title: "Home",
                        tabBarIcon: ({ color }) => (
                            <IconSymbol
                                size={28}
                                name="house.fill"
                                color={color}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="(library)"
                    options={{
                        title: "Library",
                        tabBarIcon: ({ color }) => (
                            <IconSymbol
                                size={28}
                                name="music.note.list"
                                color={color}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name={"(playlists)"}
                    options={{
                        title: "Playlists",
                        tabBarIcon: ({ color }) => (
                            <IconSymbol
                                size={28}
                                name={"list.dash"}
                                color={color}
                            />
                        ),
                    }}
                />
            </Tabs>
        </>
    );
}
