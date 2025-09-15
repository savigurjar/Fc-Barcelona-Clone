import { Link } from "react-router";
import { useSelector } from "react-redux";
import "../css/Header.css";
import user from "../assets/user.png";
import fclogo from "../assets/fclogo.jpeg";

function Header() {
    const { count } = useSelector((state) => state.slice1);

    return (
        <header id="header">
            <div className="first">
                <h1>Football Club Barcelona</h1>
                <div className="user-login">
                    <img src={user} alt="User Icon" />
                    <Link to="/login">Login</Link>
                </div>
            </div>

            <div className="second">
                <nav className="main-nav">
                    <Link to="/">
                        <img src={fclogo} alt="FC Barcelona Logo" />
                    </Link>
                    <ul>
                        <li><Link to="/first-team">First Team</Link></li>
                        <li><Link to="/club">Club</Link></li>
                        <li><Link to="/espai-barca">Espai Barca</Link></li>
                        <li><Link to="/barca-teams">Barca Teams</Link></li>
                    </ul>
                </nav>

                <nav className="secondary-nav">
                    <ul>
                        <li><Link to="/shop">Shop</Link></li>
                        <li><Link to="/tickets">Tickets</Link></li>
                        <li><Link to="/cart">Cart ({count})</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;
