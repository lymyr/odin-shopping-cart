export default function CheckoutFooter({cart}) {
    const total = Math.round(
        cart.reduce((sum, product) => sum + product.price*product.amount, 0)*100
    )/100
    return (
        <footer>
            <div>
                <p><strong>Total:</strong> ${total}</p>
                <button>Checkout</button>
            </div>
        </footer>
    )
}