import { useState } from "react";


function BtnStateFul() {
  const [count, setCount] = useState(0)
 return(<div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Count is {count}
        </button></div>) 
}

export default BtnStateFul
