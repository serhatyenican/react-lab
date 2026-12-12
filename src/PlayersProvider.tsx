import type {ReactNode} from "react";
import {usePlayers} from "./usePlayers";
import {PlayersContext} from "./players";

type Props = { children: ReactNode };

function PlayersProvider({ children }: Props) {
    const playersResult = usePlayers();
    return (
        <PlayersContext value={playersResult}>
            {children}
        </PlayersContext>
    )
}

export default PlayersProvider;