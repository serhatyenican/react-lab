import type {UsePlayersResult} from "./usePlayers";
import {createContext, useContext} from "react";

export const PlayersContext = createContext<UsePlayersResult | null>(null)

export function usePlayersContext(): UsePlayersResult {
    const playersContext = useContext(PlayersContext)
    if(playersContext === null) {
        throw new Error('usePlayersContext() needs a PlayersContext above it')
    }
    return playersContext
}