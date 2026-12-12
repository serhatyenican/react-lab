import { describe, expect, it } from 'vitest'
import {onlineCount} from "./onlineCount";

describe('onlineCount', () => {
    it('gives number of online players', () => {
        const player = {id: 1, online: false, rating: 2, name: 'player'}
        expect(onlineCount([])).toEqual(0)
        expect(onlineCount([{...player, online: false}, {...player, online: false}])).toEqual(0)
        expect(onlineCount([{...player, online: true}, {...player, online: true}])).toEqual(2)
    })
})