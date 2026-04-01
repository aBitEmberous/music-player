import { createContext, ReactNode, useContext, useState } from "react";
import { AudioPlaylist, useAudioPlaylist } from "expo-audio";

interface I_PlayerContext {
    player: AudioPlaylist;
    showFullscreenPlayer: boolean;
    setShowFullscreenPlayer: (val: boolean) => void;
}

const PlayerContext = createContext({} as I_PlayerContext);

export function PlayerContextProvider(props: { children: ReactNode }) {
    const [showFullscreenPlayer, setShowFullscreenPlayer] = useState(false);
    const player = useAudioPlaylist({});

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
