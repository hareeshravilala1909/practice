import Footer from "../Footer";
import Header from "../Header";

function Loop() {
  const products = ["iPhone", "Samsung", "OnePlus"];
  const Hareesh = [
    {id:1, name:'iphone', price:82000},
    {id:1, name:'onePlus', price:2700}
  ] 

  return (
    <div className="container-fluid">
                <div><Header/></div>

            <div style={{minHeight:'80vh'}}>
                <ul>
                    {Hareesh.map((harish)=>(
                        <li key={harish.id}>
                            <h6>{harish.name}</h6>
                            <h6>{harish.price}</h6>
                        </li>
                    ))}
                </ul>

                <ul>
                    {products.map((product)=>(
                        <li key={product}>{product}</li>
                    ))}
                </ul>

            <ul>
            {products.map((product) => (
                <li key={product}>{product}</li>
            ))}
            </ul>
            </div>


            <div><Footer/></div>
    </div>
  );
}
export default Loop