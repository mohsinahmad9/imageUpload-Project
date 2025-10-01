import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Link, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import FetchData from './components/FetchData'
import Post from './components/Post'
import Edit from './components/Edit'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
     
      <div className='container'>
        <div className='row'>
          <div className='navbar bg-primary px-5 text-white'>
            <h1>Image Upload Example</h1>
          </div>
        </div>
        <div className='row'>
          <div className='col-md-3 bg-light'>
            <div className='p-2 '>
              
              <Navbar/>
              
            </div>
          </div>
          <div className='col-md-9'>
            <div className='p-2'>
              <Routes>
                <Route path='/' element={<FetchData/>}></Route>
                <Route path='/post' element={<Post/>}></Route>
                <Route path='/edit/:id' element={<Edit/>}></Route>
              </Routes>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
