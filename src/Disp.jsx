import  { useContext } from 'react'
import Ct from './Ct'
const Disp = () => {
    let {data}=useContext(Ct)

  return (
    <div>
        {data.length === 0 && <p>No data available</p>}
      {data.map((item, index) => (
        <div key={index} className="card">
          <p>Name: {item.name}</p>
          <p>Age: {item.age}</p>
          <p>City: {item.city}</p>
        </div>
      ))}
    </div>
  )
}

export default Disp
