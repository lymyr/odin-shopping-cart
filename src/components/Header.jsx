import { Link } from "react-router";

function Header({cart}) {
    return (
        <header>
            <div>
                <h1>Odin Shopping Cart</h1>
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/cart">Cart <p>{cart.length}</p></Link>
                </nav>
            </div>
        </header>
    )
}

export default Header