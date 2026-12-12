import {usePlayersContext} from "./players";
import {Outlet} from "react-router";

function RequireLoaded() {
    const { state } = usePlayersContext();
    return (
        <>
            {state.kind === "loading" && (<p>Loading...</p>) }
            {state.kind === "failed" && (<p>Error: {state.message}</p>) }
            {state.kind === "loaded" && (<Outlet/>) }
        </>
    )
}

export default RequireLoaded;