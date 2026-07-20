import { Link, useLocation } from "react-router";

function Header({cart}) {
    const pn = useLocation().pathname

    return (
        <header>
            <div>
                <h1>Odin Shopping Cart</h1>
                <nav>
                    <Link to="/" className={pn == "/" ? "activeNav" : undefined}>Home</Link>
                    <Link to="/shop" className={pn == "/shop" ? "activeNav" : undefined}>Shop</Link>
                    <Link to="/cart" className={pn == "/cart" ? "activeNav" : undefined}>Cart <p>{cart.length}</p></Link>
                </nav>
            </div>
        </header>
    )
}

export default Header