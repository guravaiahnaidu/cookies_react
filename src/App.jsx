import { BrowserRouter, Route, Routes } from "react-router-dom"
import Nav from "./Nav"
import Ct from "./Ct"
import Disp from "./Disp"
import Add from "./Add"
import { useEffect, useState } from "react"
import Cookies from "js-cookie"
const App = () => {
  let [data,setData]=useState([])
  useEffect(()=>{
    let arr=Cookies.get("arr")
    if(arr!=undefined)
    {
      setData(JSON.parse(arr))
    }
    else{
      setData([])
    } 

  },[])

  let adddata=(obj)=>{
    Cookies.set("arr",JSON.stringify([...data,obj]),{expires:9})
    setData([...data,obj])
  }
  let obj={"data":data,"adddata":adddata}
  return (
    <BrowserRouter>
    <Nav/>
    <Ct.Provider value={obj}>
      <Routes>
        <Route path="/" element={<Disp/>}/>
        <Route path="/add" element={<Add/>}/>
      </Routes>

    </Ct.Provider>

    
    </BrowserRouter>
  )
}

export default App
