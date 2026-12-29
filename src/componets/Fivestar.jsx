import { useState } from "react";
import { FaStar } from "react-icons/fa";


function FiveStar() {

  const Star=[1,2,3,4,5]

  const[rating, setRating]=useState(0)
  const[hover, setHover]=useState(0)

  return (
    <div>
      <h1>Five start</h1>
      <div>
        {Star.map((star)=>
        <FaStar key={star} size={50}
        className={
          star<=(hover||rating)
          ?"mx-1 text-warning"
          :"mx-1 text-secondary"
        }
        onMouseEnter={()=>setHover(star)}
        onMouseLeave={()=>setHover(0)}
        onClick={()=>setRating(star)}
        />
        )

        }
      </div>

    </div>
  );
}
export default FiveStar;