import React from 'react'
import {useNavigator} from 'react-router-dom'

function Home() {
    const navigate=useNavigate();
    function handleLogin(){
        console.log("Buttton Clicked");
        navigate('/contact');
    }
  return (
    <div>
      <button onclick={handleLogin}>Login</button>
    </div>
  )
}

export default Home
