import React, { useEffect, useState } from 'react'

const App = () => {
  const[data,setdata]=useState([]);
  const[search,setsearch]=useState("");
  useEffect(() => {
     fetch('https://fakestoreapi.com/products')
       .then(response => response.json())
       .then(data => setdata(data));
   }, []);
  return (
    <div>
      <input onChange={(e)=>setsearch(e.target.value)} placeholder='Search product name'/>
      {
        data
        .filter((item,index)=>item.category.toLowerCase().includes(search))
        .map((item,index)=>{
        return(
          <div key={item.id}>
            <div>{item.title}</div>
            <img src={item.img} height={"200px"} width={"200px"}></img>
          </div>
        )
      })
      }
    </div>
  )
}

export default App