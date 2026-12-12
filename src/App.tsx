import {Route, Routes} from "react-router";
import PlayersPage from "./pages/PlayersPage";
import PlayerDetailPage from "./pages/PlayerDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import RequireLoaded from "./RequireLoaded";

function App() {
    return (
        <>
            <h1>Players</h1>
            <Routes>
                <Route element={<RequireLoaded />}>
                    <Route path="/" element={<PlayersPage />} />
                    <Route path="/players/:id" element={<PlayerDetailPage />} />
                </Route>
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </>
    )
}

export default App
