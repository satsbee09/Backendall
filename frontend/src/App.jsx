import { useState } from 'react'
import { useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'

function App() {
  const [jokes,setjokes]=useState([]);
  useEffect(()=>{
    axios.get('api/jokes').then((response)=>{
      setjokes(response.data)
    }
  )
  .catch((error)=>{
    console.log(error)
  })
  })

  return (
   <>
   <h1>hello</h1>
   <p>JOKES:{jokes.length}</p>
   {
    jokes.map((joke1,index)=>(
      <div key={joke1.id}>
        <h3>{joke1.title}</h3>
        <p>{joke1.joke}</p>
      </div>
    ))
   }
   </>
  )
}

export default App
