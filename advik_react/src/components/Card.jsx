import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (prop) => {
  return (
  
    <div className ='card'>
        {/*top */}
        <div className = 'top'>
        <img src = {prop.img} alt ='img'/> 
        <button className = "save-btn">Save <Bookmark size={14}/>
        </button>
        </div>

         {/* CENTER */}
        <div className="card-center">
            <p className="company">{prop.company}</p>
        <h2>{prop.name}</h2> 
        <div className="tags">
          <span>{prop.type}</span>
          <span>{prop.level}</span>
        </div>
      </div>
       
        {/* BOTTOM */}
      <div className="card-bottom">
        <div>
          <h3>{prop.salary}</h3>
          <p>{prop.location}</p>
        </div>
        <button className="apply-btn">Apply now</button>
      </div>

    </div>
  
  )
}

 
export default Card 