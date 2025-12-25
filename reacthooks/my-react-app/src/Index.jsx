import React from 'react'
import {BrowserRouter,Link} from 'react-router-dom'

function Index() {
  return (
    <div><h1>This is Index Page</h1>
      <nav>
      <Link to='/home'>Home Page</Link>
      <Link to='/about'>About Page</Link>
      <Link to='/contact'>Contact Page</Link>
      </nav>
    </div>
  );
}

export default Index