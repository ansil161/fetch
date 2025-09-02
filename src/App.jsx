import { useEffect } from "react"
import { useState } from "react"


function Fun(){

  const[post,setpost]=useState([])
  useEffect(()=>{

    fetch("https://dummyjson.com/quotes")
      .then(response => response.json())
      .then(posts => setpost(posts.quotes.splice(1,10)))
  },[])
  
  return(
    <div>
      {post.map((post)=>{

       return  <h1 key={post.id}>{post.quote}</h1>

      })}

    </div>
  )
}
export default Fun

