export type Player = {
    id: number;
    name: string;
    rating: number;
    online: boolean;
}

export async function loadPlayers(): Promise<Player[]> {
    const response = await fetch('/players.json')   // wait for the response
    if (!response.ok) {
        throw new Error(`Failed to load: ${response.status}`)
    }
    return (await response.json()) as Player[]     // read the body as JSON
}