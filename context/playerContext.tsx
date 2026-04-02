import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";
import {
    AudioPlaylist,
    setAudioModeAsync,
    setIsAudioActiveAsync,
    useAudioPlaylist,
    useAudioPlaylistStatus,
} from "expo-audio";

interface I_PlayerContext {
    player: AudioPlaylist;
    showFullscreenPlayer: boolean;
    setShowFullscreenPlayer: (val: boolean) => void;
}

const PlayerContext = createContext({} as I_PlayerContext);

export function PlayerContextProvider(props: { children: ReactNode }) {
    const [showFullscreenPlayer, setShowFullscreenPlayer] = useState(false);
    const player = useAudioPlaylist({});

    useEffect(() => {
        setAudioModeAsync({
            playsInSilentMode: true,
            shouldPlayInBackground: true,
            interruptionMode: "doNotMix",
        });
        setIsAudioActiveAsync(true);
    }, []);

    // TODO: Fix android background playback
    //https://expo.canny.io/feature-requests/p/expo-audio

    return (
        <PlayerContext.Provider
            value={{ player, setShowFullscreenPlayer, showFullscreenPlayer }}
        >
            {props.children}
        </PlayerContext.Provider>
    );
}

export function usePlayerContext() {
    return useContext(PlayerContext);
}
