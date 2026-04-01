import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
    BottomSheetModal,
    BottomSheetModalProvider,
    BottomSheetView,
} from "@gorhom/bottom-sheet";
import { ThemedText } from "@/components/themed-text";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePlayerContext } from "@/context/playerContext";
import { StyleSheet } from "react-native";
import { THEME } from "@/lib/theme";
import {
    SafeAreaView,
    useSafeAreaInsets,
} from "react-native-safe-area-context";
import { CurrentTrackFullscreen } from "@/components/player/fullscreen/current-track-fullscreen";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useCurrentSongMetadata } from "@/hooks/useCurrentSongMetadata";
import { FastAverageColor } from "fast-average-color";
import { getAverageColor } from "@somesoap/react-native-image-palette";

export function PlayerFullscreen() {
    const ref = useRef<BottomSheetModal>(null);
    const safe = useSafeAreaInsets();
    const metaData = useCurrentSongMetadata();
    const themeColor = useThemeColor({}, "background");

    const [bg, setBg] = useState(themeColor);

    useEffect(() => {
        async function run() {
            const fac = new FastAverageColor();

            if (!metaData?.picture?.uri) return;

            const color = await getAverageColor(metaData?.picture?.uri!);
            setBg(color);
        }
        run();
    }, [metaData]);

    const { showFullscreenPlayer, setShowFullscreenPlayer } =
        usePlayerContext();

    useEffect(() => {
        if (showFullscreenPlayer) {
            ref.current?.present();
            ref.current?.expand();
        } else {
            ref.current?.close();
        }
    }, [showFullscreenPlayer]);
    return (
        <BottomSheetModal
            ref={ref}
            snapPoints={["100%"]}
            enablePanDownToClose={true}
            enableDismissOnClose={false}
            enableDynamicSizing={false}
            onChange={(index) => {
                if (index === -1) {
                    setShowFullscreenPlayer(false);
                }
            }}
            backgroundStyle={{
                ...styles.background,
                backgroundColor: bg,
                experimental_backgroundImage: "",
            }}
            handleIndicatorStyle={{
                ...styles.handleIndicator,
                top: safe.top,
            }}
        >
            <BottomSheetView className={"h-full"}>
                <SafeAreaView className={"p-8 w-full h-full "}>
                    <CurrentTrackFullscreen />
                </SafeAreaView>
            </BottomSheetView>
        </BottomSheetModal>
    );
}

const styles = StyleSheet.create({
    background: {
        backgroundColor: THEME.dark.background,
    },
    handleIndicator: {
        backgroundColor: "#fff",
        width: 64,
    },
});
