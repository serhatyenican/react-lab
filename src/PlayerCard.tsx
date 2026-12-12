import {Link} from "react-router";

type PlayerCardProps = {
    id: number;
    name: string
    rating: number
    online: boolean
    onToggle: () => void
}

function PlayerCard({ id, name, rating, online, onToggle }: PlayerCardProps) {
    return <p><Link to={`/players/${id}`}><span>{name}</span></Link> <span>({rating})</span> · <span>{online ? 'online' : 'offline'}</span> <button name="Change" onClick={onToggle}>Change</button> </p>
}

export default PlayerCard