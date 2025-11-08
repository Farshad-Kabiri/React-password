import { Icon } from "react-icons-kit";
import { eye } from "react-icons-kit/feather/eye";
import { useState } from "react";
import { eyeOff } from "react-icons-kit/feather/eyeOff";

import React from 'react'

function App() {

  const [type, setType] = useState("")
  const [icon, setIcon] = useState(eyeOff)

 const handleClick =()=>{
  if (type === 'password') {
    setType('text')
    setIcon(eye)
  }else{
    setType('password')
    setIcon(eyeOff)
  }
 }

  return (
    <div className="wrapper">
      <div className="input-fields">
      <span key={icon} onClick={handleClick}><Icon icon={icon} size={25} /></span>
        <input type={type} />
        
      </div>
    </div>
  )
}

export default App
