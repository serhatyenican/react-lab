import {useEffect, useState} from "react";
import {loadPlayers, type Player} from "./api";

type State =
    | { kind: 'loading'}
    | { kind: 'loaded'}
    | { kind: 'failed'; message: string }


export type UsePlayersResult = {
    state: State;
    players: Player[];
    toggle: (id: number) => void;
}

export function usePlayers(): UsePlayersResult {
    const [players, setPlayers] = useState<Player[]>([]);
    const [state, setState] = useState<State>({kind: "loading"});

    useEffect(() => {
        let ignore = false;
        loadPlayers()
            .then(players => {
                if (ignore) return;
                setState({kind: "loaded"});
                setPlayers(players);
            })
            .catch(e => {
                if (ignore) return;
                setState({kind: 'failed', message: e.message})
            });
        return () => {ignore = true}
    }, [])

    function toggle(id: number) {
        setPlayers(players.map((p) => p.id === id ? {...p, online: !p.online} : p));
    }

    return {players, state, toggle};
}