import { Link } from "react-router";

function Header() {
    return (
        <header>
            <h1>lol</h1>
            <Link to="/">Home</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/shop">Shop</Link>
        </header>
    )
}

export default Header