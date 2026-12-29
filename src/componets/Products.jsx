import { useEffect, useState } from "react"
import Footer from "../Footer"
import Header from "../Header"
import axios from "axios"


function Products(){

    // https://dummyjson.com/products

    const [products, setProducts] = useState([]);

    useEffect(()=>{
        async function getProducts(){
            let apiRes = await axios.get("https://dummyjson.com/products")
            setProducts(apiRes.data.products)
        }
        getProducts()

    },[])




    return(
        <div className="container">
            <div className="row">
                    <Header/>
            </div>

            <div className="row">
                <div className="row mt-5 mb-5">
                    {
                        products.map( product=>(
                            <div className="col-3">
                                <div className="card shadow">
                                    <img src={product.images} className="card-img-top img-thumbnail"/>
                                    <div className="card-body">
                                        <h3>{product.title}</h3>
                                        <p>{product.description}</p>

                                    </div>

                                </div>

                            </div>
                        ))
                    }
                
                </div>
            </div>


            <div className="row">
                    <Footer/>
            </div>

        </div>
    )
}
export default Products