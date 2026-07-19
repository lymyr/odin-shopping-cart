import { useOutletContext } from "react-router"
import Card from "../components/Card"

function Cart() {
    const [cart, setCart] = useOutletContext()
    return (
        <>
            {
                cart.length > 0 ? 
                <div>
                    {cart.map(product => 
                            <Card 
                                key={product.id} 
                                id = {product.id}
                                title={product.title} 
                                price={product.price}
                                image={product.image}
                                cart={cart}
                                setCart={setCart}
                            />
                        )}
                </div> :
                <div>Cart empty. Go to shop page so we could get rich :)</div>
            }
            
        </>
    )
}

export default Cart