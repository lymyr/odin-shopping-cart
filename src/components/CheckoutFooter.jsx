import { useNavigate } from "react-router"
import styles from "../styles/Button.module.css"

export default function CheckoutFooter({cart}) {
    const total = Math.round(
        cart.reduce((sum, product) => sum + product.price*product.amount, 0)*100
    )/100
    const nav = useNavigate()
    const classes = total !== 0 ? [styles.checkoutBtn] : [styles.checkoutBtn, styles.disabled]
    return (
        <footer>
            <div>
                <p data-testid="total"><strong>Total:</strong> ${total}</p>
                <button 
                    className={classes.join(", ")}
                    onClick={() => total !== 0 && nav("/cart")}
                >Checkout</button>
            </div>
        </footer>
    )
}