import point from "../assets/point.jpg"
import styles from "../styles/Home.module.css"

function Home() {
    return (
        <>
            <div className={styles.homeContainer}>
                <div className={styles.homeHeader}>
                    <img src={point} alt="person pointing at the camera"></img>
                    <h2>Hey! Plz buy our products :)</h2>
                    <p>
                        Look, we’re not playing hard to get. Mostly because we’re desper—uh, I mean, we have cool stuff. So go buy NOW!
                    </p>
                    <p>
                        From the everyday essentials you actually need to those weirdly specific items you impulse-buy at 2:00 AM, we’ve stocked our digital shelves with the absolute best of... well, everything. (GIVE US YOUR MONEY!!)
                    </p>
                </div>
                <div className={styles.homeBody}>
                    <h3>Here is why you should hit that "Add to Cart" button:</h3>
                    <div>
                        <h4>Zero Fluff</h4>
                        <p>Just awesome, high-quality gear at prices that makes your wallet cry. (oh no)</p>
                    </div>
                    <div>
                        <h4>Curated Chaos</h4>
                        <p>A little bit of everything, hand-picked so you don't have to scroll through junk.</p>
                    </div>
                    <div>
                        <h4>Fast & Friendly</h4>
                        <p>We ship quick, pack with care, and actually love having you—specifically, we love you giving us your money.</p>
                    </div>
                </div>
                <div className={styles.homeFooter}>
                    Go ahead, treat yourself. Your future package is waiting!
                </div>
            </div>
        </>
    )
}

export default Home