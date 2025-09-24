
import { useState } from 'react'
import './App.css'

function App() {
   
   const colors=JSON.parse(localStorage.getItem('color'))   

   const [r,setR]=useState(colors && colors.r?colors.r:0);
   const [g,setG]=useState(colors && colors.g?colors.g:0);
   const [b,setB]=useState(colors && colors.b?colors.b:0);

   const save=()=>{
    console.log('saved')

    localStorage.setItem("color",JSON.stringify({r,g,b}))
   }

  return (
    <div className='flex flex-col justify-center items-center bg-slate-300 p-5'>

      
      <h1 className='mb-5'>hello color-plate</h1>

      <div style={{backgroundColor:'rgb('+r+','+g+','+b+')', height:200, width:200}}>

      </div>

      <div className="flex flex-col w-[50%] gap-5 mt-10">

        <div className=" flex justify-between ">
                  <label htmlFor=""> RED:</label>
        value={r}
        </div>
       
        <input type="range" value={r} min={0} max={255} onChange={(event)=>setR(event.target.value)} />


         <div className="flex justify-between">
             <label htmlFor="">GREEN:</label>
             value={g}
         </div>
        
        <input type="range"  value={g} min={0} max={255} onChange={(event)=>setG(event.target.value)} />


        <div className="flex justify-between">
          <label htmlFor="">BLUE:</label>
          value={b}
        </div>
        <input type="range" value={b} min={0} max={255} onChange={(event)=>setB(event.target.value)} />
      </div>

      <button className=' bg-green-500 w-[200px] h-[50px] mt-10 rounded-lg' onClick={save}>save color combination</button>

    </div>
  )
}

export default App
