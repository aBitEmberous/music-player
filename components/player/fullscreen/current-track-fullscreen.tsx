import { usePlayerContext } from "@/context/playerContext";
import { useAudioPlaylistStatus } from "expo-audio";
import { View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import Slider from "@jellify-music/react-native-reanimated-slider";
import Animated, { useSharedValue } from "react-native-reanimated";
import { useTheme } from "@react-navigation/core";
import { useThemeColor } from "@/hooks/use-theme-color";
import { THEME } from "@/lib/theme";
import { useEffect } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { MusicFile } from "@/lib/music-file";
import { Image } from "expo-image";
import { useCurrentSongMetadata } from "@/hooks/useCurrentSongMetadata";
import { AnimatedImage } from "react-native-reanimated/src/component/Image";
import { HapticTab } from "@/components/haptic-tab";

export function CurrentTrackFullscreen() {
    const { player } = usePlayerContext();
    const status = useAudioPlaylistStatus(player);

    const currentTime = useSharedValue(status.currentTime);
    const trackBackground = useThemeColor({}, "accent");
    const color = THEME.dark.foreground;
    const themeColor = useThemeColor({}, "foreground");

    useEffect(() => {
        currentTime.value = status.currentTime;
    }, [status.currentTime]);

    const metaData = useCurrentSongMetadata();

    return (
        <View className={"flex flex-col grow p-4 w-full h-full"}>
            <View
                className={
                    "flex flex-row justify-center w-full grow items-center"
                }
            >
                <View className={"rounded-md overflow-hidden"}>
                    <AnimatedImage
                        source={{ uri: metaData?.picture?.uri as string }}
                        id={"fullscreen-album-art"}
                        style={{
                            width: status.playing ? 20 * 16 : 16 * 16,
                            height: status.playing ? 20 * 16 : 16 * 16,
                            transitionDuration: 250,
                            transitionTimingFunction: "ease-in-out",
                        }}
                        className={"transition-all"}
                    />
                </View>
            </View>

            <View className={"flex flex-col gap-4"}>
                <View>
                    <ThemedText
                        lightColor={color}
                        type={"subtitle"}
                        className={"line-clamp-1"}
                    >
                        {metaData?.title}
                    </ThemedText>
                    <ThemedText className={"line-clamp-1"} lightColor={color}>
                        {metaData?.artist}
                    </ThemedText>
                </View>

                <View>
                    <Slider
                        maxValue={status.duration}
                        value={currentTime}
                        onValueChange={(value) => {
                            player.seekTo(value);
                        }}
                        thumbWidth={0}
                        thumbShadowColor={"#fff"}
                        trackHeight={12}
                        backgroundColor={"rgba(255,255,255,0.25)"}
                        color={"rgba(255,255,255,0.75)"}
                    />
                    <View className={"flex flex-row justify-between"}>
                        <ThemedText lightColor={color}>
                            {status.playing
                                ? format(
                                      new Date(status.currentTime * 1000),
                                      "mm:ss",
                                  )
                                : "--:--"}
                        </ThemedText>
                        <ThemedText lightColor={color}>
                            {format(new Date(status.duration * 1000), "mm:ss")}
                        </ThemedText>
                    </View>
                </View>

                <View
                    className={"flex flex-row gap-12 justify-center mt-4 mb-4"}
                >
                    <HapticTab
                        className={"p-0 w-auto h-auto"}
                        onPress={() => player.previous()}
                    >
                        <IconSymbol name={"backward"} color={color} size={64} />
                    </HapticTab>
                    <HapticTab
                        className={"p-0 w-auto h-auto"}
                        onPress={() => {
                            status.playing ? player.pause() : player.play();
                        }}
                    >
                        {status.playing ? (
                            <IconSymbol
                                size={64}
                                color={color}
                                name={"pause"}
                            />
                        ) : (
                            <IconSymbol size={64} color={color} name={"play"} />
                        )}
                    </HapticTab>
                    <HapticTab
                        className={"p-0 w-auto h-auto"}
                        onPress={() => player.next()}
                    >
                        <IconSymbol name={"forward"} color={color} size={64} />
                    </HapticTab>
                </View>

                <View className={"flex flex-row gap-4 w-full"}>
                    <Button
                        variant={"outline"}
                        className={`grow h-auto`}
                        onPress={() =>
                            (player.loop =
                                status.loop === "none"
                                    ? "all"
                                    : status.loop === "all"
                                      ? "single"
                                      : "none")
                        }
                    >
                        <IconSymbol
                            size={24}
                            color={themeColor}
                            name={"repeat"}
                        />
                    </Button>
                    <Button className={'grow h-auto"'} variant={"outline"}>
                        <IconSymbol
                            size={24}
                            color={themeColor}
                            name={"list.dash"}
                        />
                    </Button>
                    <Button className={'grow h-auto"'} variant={"outline"}>
                        <IconSymbol
                            size={24}
                            color={themeColor}
                            name={"captions.bubble.fill"}
                        />
                    </Button>
                </View>
            </View>
        </View>
    );
}
