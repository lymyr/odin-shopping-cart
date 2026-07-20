import { Link, useLocation } from "react-router";

function Header({cart}) {
    const pn = useLocation().pathname
    const total = cart.reduce((sum, item) => sum+item.amount, 0)
    return (
        <header>
            <div>
                <h1>Odin Shopping Cart</h1>
                <nav>
                    <Link to="/" className={pn == "/" ? "activeNav" : undefined}>Home</Link>
                    <Link to="/shop" className={pn == "/shop" ? "activeNav" : undefined}>Shop</Link>
                    <Link to="/cart" className={pn == "/cart" ? "activeNav" : undefined}>Cart <p>{total}</p></Link>
                </nav>
            </div>
        </header>
    )
}

export default Header