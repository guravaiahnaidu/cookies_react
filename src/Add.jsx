import  { useContext,useState } from 'react'
import Ct from './Ct'
const Add = () => {
    let [user,setUser]=useState({"name":"","age":"","city":""})
    let {adddata}=useContext(Ct)
    let fun=(e)=>{
        setUser({...user,[e.target.name]:e.target.value})
    }
    let add=()=>{
        adddata(user)
        setUser({"name":"","age":"","city":""})
    }
  return (
    <div className="form">
        <input type="text" placeholder="name" name="name" value={user.name} onChange={fun}/>
        <input type="text" placeholder="age" name="age" value={user.age} onChange={fun}/>
        <input type="text" placeholder="city" name="city" value={user.city} onChange={fun}/>
        <button onClick={add}>add</button>

    </div>
  )
}

export default Add
