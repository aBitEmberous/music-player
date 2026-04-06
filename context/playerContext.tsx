import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";
import {
    AudioPlayer,
    AudioPlaylist,
    setAudioModeAsync,
    setIsAudioActiveAsync,
    useAudioPlayer,
    useAudioPlayerStatus,
    useAudioPlaylist,
    useAudioPlaylistStatus,
} from "expo-audio";
import { usePlayerStore } from "@/hooks/data/usePlayerStore";
import { Paths } from "expo-file-system";
import { SONGS_PATH } from "@/lib/constants";

interface I_PlayerContext {
    player: AudioPlayer;
    showFullscreenPlayer: boolean;
    setShowFullscreenPlayer: (val: boolean) => void;
    handlePlay: () => void;
    handlePause: () => void;
}

const PlayerContext = createContext({} as I_PlayerContext);

export function PlayerContextProvider(props: { children: ReactNode }) {
    const [showFullscreenPlayer, setShowFullscreenPlayer] = useState(false);
    const player = useAudioPlayer();
    const status = useAudioPlayerStatus(player);

    const startPlayback = usePlayerStore((state) => state.startPlayback);
    const stopPlayback = usePlayerStore((state) => state.stopPlayback);
    const nextSong = usePlayerStore((state) => state.nextSong);

    // store data
    const currentSong = usePlayerStore((state) => state.currentSong);
    const playbackActive = usePlayerStore((state) => state.playbackActive);

    useEffect(() => {
        setAudioModeAsync({
            playsInSilentMode: true,
            shouldPlayInBackground: true,
            interruptionMode: "doNotMix",
        });
    }, []);

    useEffect(() => {
        if (!currentSong) return;
        player.replace({
            uri: SONGS_PATH + currentSong.uri,
        });

        handlePlay();
    }, [currentSong]);

    useEffect(() => {
        //TODO: Fix skipping on start play.
        if (!player.playing && playbackActive) {
            nextSong();
            handlePlay();
        }
    }, [status.playing, playbackActive]);

    // TODO: Fix android background playback
    //https://expo.canny.io/feature-requests/p/expo-audio

    function handlePlay() {
        if (!currentSong) return;

        player.setActiveForLockScreen(true, {
            title: currentSong.metaData.title,
            artist: currentSong.metaData.artist,
            albumTitle: currentSong.metaData.album,
            artworkUrl: currentSong.metaData?.picture?.uri || "",
        });

        player.play();
        startPlayback();
    }

    function handlePause() {
        player.pause();
        stopPlayback();
    }

    return (
        <PlayerContext.Provider
            value={{
                player,
                setShowFullscreenPlayer,
                showFullscreenPlayer,
                handlePlay,
                handlePause,
            }}
        >
            {props.children}
        </PlayerContext.Provider>
    );
}

export function usePlayerContext() {
    return useContext(PlayerContext);
}
