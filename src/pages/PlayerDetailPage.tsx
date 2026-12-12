import {Link, useParams} from "react-router";
import {usePlayersContext} from "../players";
import PlayerCard from "../PlayerCard";

function PlayerDetailPage() {
    const id = Number(useParams().id!);
    const {players, toggle} = usePlayersContext();
    const player = players.find(p => p.id === id);
    return (
        <>
            {player ?
                <PlayerCard
                    id={player.id}
                    name={player.name}
                    rating={player.rating}
                    online={player.online}
                    onToggle={() => toggle(id)}/> :
                <p>Player not found!</p>
            }
            <Link to="/">Players</Link>
        </>
    )
}

export default PlayerDetailPage;