import {describe, expect, it, vi} from 'vitest'
import PlayerCard from "./PlayerCard";
import {render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router";
import {userEvent} from "@testing-library/user-event";

describe('PlayerCard', () => {
    it('check online text', () => {
        render(
            <MemoryRouter>
                <PlayerCard key={1} id={1} online rating={10} name={"Player 1"} onToggle={() => {}}/>
                <PlayerCard key={2} id={2} online={false} rating={20} name={"Player 2"} onToggle={() => {}}/>
            </MemoryRouter>
        )
        expect(screen.getByText("online")).toBeInTheDocument();
        expect(screen.getByText("offline")).toBeInTheDocument();
    })

    it('check toggle text', async () => {
        const onToggle = vi.fn();

        render(
            <MemoryRouter>
                <PlayerCard key={1} id={1} online rating={10} name={"Player 1"} onToggle={onToggle}/>
            </MemoryRouter>
        )

        expect(screen.getByText("online")).toBeInTheDocument();
        const user = userEvent.setup();
        const toggleButton = screen.getByRole('button', {name: 'Change' });
        expect(toggleButton).toBeInTheDocument();
        await user.click(toggleButton)
        expect(onToggle).toHaveBeenCalledOnce();
    })
})