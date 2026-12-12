import {usePlayersContext} from "./players";
import {onlineCount} from "./onlineCount";

function OnlineCounter() {
    const {players} = usePlayersContext()
    const count = onlineCount(players);
    return <p>Online {count}</p>
}

export default OnlineCounter;