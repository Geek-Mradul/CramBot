import { GraduationCap } from "lucide-react"
import { Link } from "react-router-dom"

function Navbar() {
    const user = false;
    return (
        <header>
            <div>
                <Link to="/">
                    <GraduationCap />
                    <span>CramBot</span>
                </Link>
                <nav>
                    {user ?
                        <>
                            <Link to="/profile">
                                <div>Profile</div>
                            </Link>

                        </> :
                        <>
                            <Link to="/auth/login">
                                <div>Login</div>
                            </Link>
                            <Link to="/auth/register">
                                <div>Register</div>
                            </Link>
                        </>}
                </nav>
            </div>
        </header>
    )
}
export default Navbar