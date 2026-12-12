import {Link} from "react-router";

function NotFoundPage() {
    return (
        <>
            <p>Page not found!</p>
            <Link to="/">Players</Link>
        </>
        )
}
export default NotFoundPage;