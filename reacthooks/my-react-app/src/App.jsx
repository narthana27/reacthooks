import React from 'react'
import UseEffect from './UseEffect'
import Counter from './Counter'
import Timer from './Timer'
import UsersList from './UsersList'
import Greeting from './Greeting'
import Temperature from './Temperature'
import External from './External'
import Button from './Button'
import ProductCard from './ProductCard'
import Index from './Index'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import {BrowserRouter as BS,Routes,Route} from 'react-router-dom'
function App() {
  return (
    <div><h1>This is App File</h1>
      <UseEffect/>
       <Counter/> 
       <Timer/> 
       <UsersList/>
       <Greeting/>
       <Temperature value={28} />
      <Temperature value={35} />
      <External/>
      <Index/>
      <Button/>
      <ProductCard/>
      <BrowserRouter>
      <Routes>
        <Route path='/error' element={<h1>404 Page Not Found</h1>}/>
        <Route path='/'element={<Index />}/>
        <Route path='/about'element={<About />}/>
        <Route path='/contact'element={<Contact />}/>
        <Route path='/home'element={<Home />}/>
      </Routes>
      </BrowserRouter>

      
    </div>
  )
}

export default App
