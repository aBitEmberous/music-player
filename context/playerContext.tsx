import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";
import {
    AudioPlayer,
    setAudioModeAsync,
    useAudioPlayer,
    useAudioPlayerStatus,
} from "expo-audio";
import { usePlayerStore } from "@/hooks/data/usePlayerStore";
import { SONGS_PATH, THUMBNAIL_PATH } from "@/lib/constants";
import MediaControl, { Command, PlaybackState } from "expo-media-control";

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
    const prevSong = usePlayerStore((state) => state.previousSong);

    // store data
    const currentSong = usePlayerStore((state) => state.currentSong);
    const currentIndex = usePlayerStore((state) => state.currentSongIndex);
    const queue = usePlayerStore((state) => state.queue);
    const playbackActive = usePlayerStore((state) => state.playbackActive);

    // initializes the player
    useEffect(() => {
        setAudioModeAsync({
            playsInSilentMode: true,
            shouldPlayInBackground: true,
            interruptionMode: "doNotMix",
        });

        async function initControls() {
            try {
                await MediaControl.enableMediaControls({
                    capabilities: [
                        Command.PLAY,
                        Command.PAUSE,
                        Command.NEXT_TRACK,
                        Command.PREVIOUS_TRACK,
                    ],
                    compactCapabilities: [
                        Command.PLAY,
                        Command.NEXT_TRACK,
                        Command.PREVIOUS_TRACK,
                    ],
                });
            } catch {
                console.error("Couldnt initialize controls :(");
            }
        }

        initControls();

        const removeListeners = MediaControl.addListener((event) => {
            switch (event.command) {
                case Command.PLAY: {
                    handlePlay();
                    break;
                }

                case Command.PAUSE: {
                    handlePause();
                    break;
                }
                case Command.NEXT_TRACK: {
                    nextSong();
                    break;
                }
                case Command.PREVIOUS_TRACK: {
                    prevSong();
                    break;
                }
            }
        });

        return () => {
            removeListeners();
            MediaControl.disableMediaControls();
        };
    }, []);

    // handle song updates
    useEffect(() => {
        if (!currentSong) return;
        player.replace({
            uri: SONGS_PATH + currentSong.uri,
        });

        handlePlay();
    }, [currentSong]);

    useEffect(() => {
        if (status.didJustFinish && playbackActive) {
            if (queue[currentIndex + 1] !== undefined) {
                nextSong();
            }
            handlePlay();
        }
    }, [playbackActive, status.didJustFinish]);

    async function handlePlay() {
        if (!currentSong) return;
        player.play();
        startPlayback();

        await MediaControl.updateMetadata({
            title: currentSong.metaData.title,
            artist: currentSong.metaData.artist,
            album: currentSong.metaData.album,
            artwork: {
                uri: THUMBNAIL_PATH + currentSong.metaData.picture?.uri || "",
            },
            duration: status.duration,
            elapsedTime: player.currentTime,
        });
        await MediaControl.updatePlaybackState(PlaybackState.PLAYING);
    }

    function handlePause() {
        player.pause();
        stopPlayback();
        MediaControl.updatePlaybackState(PlaybackState.PAUSED);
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
