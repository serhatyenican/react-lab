import {usePlayersContext} from "../players";
import OnlineCounter from "../OnlineCounter";
import PlayerCard from "../PlayerCard";

function PlayersPage() {
    const { players, toggle } = usePlayersContext();
    return (
        <>
            <OnlineCounter/>
            {players.map((player) => (
                <PlayerCard
                    key={player.id}
                    id={player.id}
                    name={player.name}
                    rating={player.rating}
                    online={player.online}
                    onToggle={() => toggle(player.id)}
                />))}
        </>
    )
}

export default PlayersPage;