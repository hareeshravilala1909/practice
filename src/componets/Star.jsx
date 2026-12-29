import { useState } from "react"
import { FaStar } from "react-icons/fa";
import Header from "../Header";
import Footer from "../Footer";

function Star(){

  const stars =[1,2,3,4,5]
  
  const[rating,setRating]= useState(0)
  const[hover, setHover]=useState(0)

  return(
    <div>
      <Header/>
    <div className="text-center">
      <h1>5 star rating</h1>
      <div>
        {stars.map((star)=>(
          <FaStar key={star} size={50} 
          className={
            star<=(hover||rating)
            ?"mx-1 text-warning"
            :"mx-1 text-secondary"
          }
          onMouseEnter={()=>setHover(star)}
          onMouseLeave={()=>setHover(0)}
          onClick={() => setRating(star)}
          
          />

        ))}
      </div>

      
      <div>Rating:{rating}/5</div>
      <Footer/>
      </div>

    </div>

  )
}
export default Star