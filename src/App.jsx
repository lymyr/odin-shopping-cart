import { useState } from "react";
import Header from "./components/Header";
import { Outlet } from "react-router";
import "./App.css"
import CheckoutFooter from "./components/CheckoutFooter";
export default function App() {
    const [cart, setCart] = useState([]);
    const [productCache, setProductCache] = useState([]);

    return (
        <>
            <Header cart={cart}/>
            <main>
                <Outlet context={[cart, setCart, productCache, setProductCache]} />
            </main>
            <CheckoutFooter cart={cart}/>
        </>

    )
}