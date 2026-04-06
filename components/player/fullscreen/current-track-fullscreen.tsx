import { usePlayerContext } from "@/context/playerContext";
import { useAudioPlayerStatus, useAudioPlaylistStatus } from "expo-audio";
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
import { usePlayerStore } from "@/hooks/data/usePlayerStore";
import { THUMBNAIL_PATH } from "@/lib/constants";

export function CurrentTrackFullscreen() {
    const { player, handlePause, handlePlay } = usePlayerContext();
    const status = useAudioPlayerStatus(player);

    const previous = usePlayerStore((state) => state.previousSong);
    const next = usePlayerStore((state) => state.nextSong);
    const loop = usePlayerStore((state) => state.loopMode);
    const playing = usePlayerStore((state) => state.playbackActive);

    const currentTime = useSharedValue(status.currentTime);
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
                        source={{
                            uri: (THUMBNAIL_PATH +
                                metaData?.picture?.uri) as string,
                        }}
                        id={"fullscreen-album-art"}
                        style={{
                            width: playing ? 20 * 16 : 16 * 16,
                            height: playing ? 20 * 16 : 16 * 16,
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
                        onPress={() => previous()}
                    >
                        <IconSymbol
                            name={"backward.fill"}
                            color={color}
                            size={64}
                        />
                    </HapticTab>
                    <HapticTab
                        className={"p-0 w-auto h-auto"}
                        onPress={() => {
                            status.playing ? handlePause() : handlePlay();
                        }}
                    >
                        {status.playing ? (
                            <IconSymbol
                                size={64}
                                color={color}
                                name={"pause.fill"}
                            />
                        ) : (
                            <IconSymbol
                                size={64}
                                color={color}
                                name={"play.fill"}
                            />
                        )}
                    </HapticTab>
                    <HapticTab
                        className={"p-0 w-auto h-auto"}
                        onPress={() => next()}
                    >
                        <IconSymbol
                            name={"forward.fill"}
                            color={color}
                            size={64}
                        />
                    </HapticTab>
                </View>

                <View className={"flex flex-row gap-4 w-full"}>
                    <Button variant={"outline"} className={`grow h-auto`}>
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
