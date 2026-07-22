import { useState } from "react"
import styles from "../styles/Card.module.css"

function Card({id, title, price, image, cart, setCart, isCart,  cartIndex, cartItemAmount}) {
    const [amount, setAmount] = useState(isCart ? cartItemAmount : 1);

    function isNumber(inp) {
        const regex = /^[0-9]+$/
        if (inp.match(regex))
            return true
        else return false
    }

    function handleQuantityChange(e) {
        let userInp = e.target.value
        if (userInp === "")
            setAmount("")
        else if (isNumber(userInp)) {
            if (userInp.length == 2 && userInp[0] == 0)
                userInp = userInp[1]
            setAmount(parseInt(userInp))
        }
    }

    function handleAddCart() {
        if (cart.length < 1)
            setCart([{
                id,
                title,
                price,
                image,
                amount,
            }])
        else {
            let hasAdded = false;
            let cartCopy = [...cart]
            for (let i = 0; i < cartCopy.length; i++) {
                if (cartCopy[i].id == id) {
                    cartCopy[i].amount += amount
                    setCart(cartCopy)
                    hasAdded = true;
                    break;
                }
            }
            if (!hasAdded)
                setCart([...cart, {
                    id,
                    title,
                    price,
                    image,
                    amount,
                }])  
        }
        setAmount(1);
    }

    function handleUpdateCart() {
        let cartCopy = [...cart];
        if (amount === 0 || amount === "0") {
            cartCopy.splice(cartIndex, 1)
        }
        else if (amount != "") {
            cartCopy[cartIndex].amount = amount
        }
        setCart(cartCopy)
    }

    function isValidAmount() {
        if (!isCart) {
            if (amount != 0 && amount !== "")
                return true
            else return false
        }
        else {
            if (amount !== "" )
                return true
            else return false
        }
    }

    function amountHasChanged() {
        if (isCart)
            return cart[cartIndex].amount !== amount
        return true
    }

    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <img src={image}></img>
            </div>
            <p className={styles.title} data-testid="title">{title}</p>
            <p className={styles.price} data-testid="price">${amount != 0 && amount != "" ? Math.round(price*amount*100)/100 : price}</p>
            <div className={styles.inputGroup}>
                <input
                    onChange={(e) => handleQuantityChange(e)}
                    value={amount}
                />
                <div>
                    <button className={styles.quantBtn} onClick={() => {
                        if (amount == "") setAmount(1)
                        else setAmount(parseInt(amount)+1)
                    }}>+</button>
                    <button className={isValidAmount() && ((!isCart && amount !== 1) || (isCart && amount !== 0)) ? styles.quantBtn : styles.disabledQuantBtn} onClick={() => ((!isCart && amount > 1) || (isCart && amount > 0)) && setAmount(parseInt(amount)-1)}>-</button>
                </div>
            </div>
            {!isCart && !isValidAmount() && <p className={styles.error}>please input a valid amount</p>}
            <button className={ isValidAmount() && amountHasChanged() ? styles.cartBtn : styles.disabledCartBtn} onClick={() => {
                        if (!isCart && isValidAmount())
                            handleAddCart()
                        else if (isCart && isValidAmount() && amountHasChanged())
                            handleUpdateCart()
            }}>{isCart ? "Apply Changes" : "Add to Cart"}</button>
        </div>
    )
}

export default Card