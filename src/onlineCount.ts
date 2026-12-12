import type {Player} from "./api";

export function onlineCount(players: Player[]): number {
    return players.filter(p => p.online).length;
}