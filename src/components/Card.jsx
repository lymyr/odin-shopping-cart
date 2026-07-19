import { useState } from "react"
import styles from "../styles/Card.module.css"

function Card({id, title, price, image, cart, setCart}) {
    const [amount, setAmount] = useState(1);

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
            setAmount(userInp)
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
    }

    function isValidAmount() {
        if (amount != 0 && amount !== "")
            return true
        else return false
    }
    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <img src={image}></img>
            </div>
            <p className={styles.title}>{title}</p>
            <p className={styles.price}>${amount != 0 && amount != "" ? Math.round(price*amount*100)/100 : price}</p>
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
                    <button className={isValidAmount() && amount !== 1 ? styles.quantBtn : styles.disabledQuantBtn} onClick={() => amount > 1 && setAmount(parseInt(amount)-1)}>-</button>
                </div>
            </div>
            {!isValidAmount() && <p className={styles.error}>please input a valid amount</p>}
            <button className={ isValidAmount() ? styles.cartBtn : styles.disabledCartBtn} onClick={() => {
                        if (isValidAmount())
                            handleAddCart()
                }}>Add to cart</button>
        </div>
    )
}

export default Card