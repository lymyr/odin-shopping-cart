import { useLocation, useOutletContext } from "react-router"
import Card from "../components/Card"

function Cart() {
    const [cart, setCart] = useOutletContext()
    const isCart = useLocation().pathname === "/cart"
    
    return (
        <>
            {
                cart.length > 0 ? 
                <div className="cartWrapper">
                    {cart.map((product, index) => 
                            <Card 
                                key={product.id} 
                                id = {product.id}
                                title={product.title} 
                                price={product.price}
                                image={product.image}
                                cartItemAmount={product.amount}
                                cartIndex={index}
                                cart={cart}
                                setCart={setCart}
                                isCart={isCart}
                            />
                        )}
                </div> 
                :
                <div className="log">
                    <p>Cart empty. Go to shop page so we could get rich :)</p>
                </div>
            }
            
        </>
    )
}

export default Cart