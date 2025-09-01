
import "../css/Header.css"
import user from "../assets/user.png"
import fclogo from "../assets/fclogo.jpeg"
function Header() {
    return (
        <>



            <header id="header">

                <div className="first">
                    <h1>Football Club Barcelona</h1>
                <div className="user-login">
                    <img src={user} alt="User Icon" />
                    <p>Login</p>
                </div>
                </div>

                <div className="second">
                    <nav className="main-nav">
                    <img src={fclogo}/>
                    <ul>
                        <li>First TEAM</li>
                        <li>CLUB</li>
                        <li>ESPAI BARCA</li>
                        <li>BARCA TEAMS</li>
                    </ul>
                </nav>

                <nav className="secondary-nav">
                    <ul>
                        <li>Shop</li>
                        <li>Tickets</li>
                    </ul>
                </nav>
                </div>
            </header>





        </>
    )
}
export default Header;