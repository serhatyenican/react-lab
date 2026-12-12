import {describe, expect, it, vi} from "vitest";
import {loadPlayers} from "./api";
import {render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router";
import PlayersProvider from "./PlayersProvider";
import App from "./App";
import {userEvent} from "@testing-library/user-event";

vi.mock('./api')

function renderAtPath(path: string) {
    render(
        <MemoryRouter initialEntries={[path]}>
            <PlayersProvider>
                <App/>
            </PlayersProvider>
        </MemoryRouter>
    )
}

describe('App', () => {
    it('renders players', async () => {
        vi.mocked(loadPlayers).mockResolvedValue([{id: 1, name:"Player 1", rating: 10, online: true}])
        renderAtPath("/")
        expect(screen.getByText("Loading...")).toBeInTheDocument()
        expect(await screen.findByText("Player 1")).toBeInTheDocument()
        expect(screen.getByText("Online 1")).toBeInTheDocument()

        const user = userEvent.setup();
        await user.click(screen.getByRole('button', {name: 'Change'}))
        expect(screen.getByText("Online 0")).toBeInTheDocument()
    })

    it('player not found', async () => {
        vi.mocked(loadPlayers).mockResolvedValue([{id: 1, name:"Player 1", rating: 10, online: true}])
        renderAtPath("/players/99");
        expect(await screen.findByText("Player not found!")).toBeInTheDocument()
    })
})