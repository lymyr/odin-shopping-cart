import { useState, useEffect } from "react"
import Card from "../components/Card"
import { useLocation, useOutletContext } from "react-router";

function useFetchProducts(productCache, setProductCache) {
    const [products, setProducts] = useState(null);
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null);
    useEffect(() => {
        if (productCache.length > 0) {
            setProducts(productCache)
            setLoading(false)
        }
        else {
            (async () => {
                try {
                    setLoading(true)
                    const fetchProd = await fetch('https://fakestoreapi.com/products')
                    if (!fetchProd.ok)
                        throw new Error("Server Error")
                    const res = await fetchProd.json()
                    setProductCache(res);
                    setError(null)
                } 
                catch(e) {
                    setError(e)
                }
            })()
        }
    }, [productCache, setProductCache])

    return {products, loading, error}
}


function Shop() {
    const [cart, setCart, productCache, setProductCache] = useOutletContext()
    const { products, loading, error } = useFetchProducts(productCache, setProductCache)
    const isCart = useLocation().pathname === "/cart"
    if (loading)
        return ( 
            <div className="log">
                <h1 className="loading">Loading</h1>
            </div>
        )
    else if (error !== null) {
        console.error(error)
        return (
            <div className="log">
                <h1>something went wrong :(</h1>
            </div>
        )
    }
    else if (products != null) {
        return (
            <div>
                <div className={"shopWrapper"}>
                    {products.map((product, index) => 
                        <Card 
                            key={product.id} 
                            id = {product.id}
                            title={product.title} 
                            price={product.price}
                            image={product.image}
                            prodIndex={index}
                            cart={cart}
                            setCart={setCart}
                            isCart={isCart}
                        />
                    )}
                </div>
            </div>
        )
    }
}

export default Shop