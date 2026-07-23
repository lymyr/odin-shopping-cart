import { useNavigate } from "react-router"
import styles from "../styles/Button.module.css"
export default function Error() {
    const nav = useNavigate()
    return (
        <>
            <div className="error">
                <h1>
                    this page doesn't exist
                </h1>
                <button className={styles.button} onClick={() => nav("/")}>click here to return to home</button>
            </div>
        </>
        
    )
}