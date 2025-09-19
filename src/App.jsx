import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MovieList from './features/movies/MovieList'
import Navbar from './component/navbar/navbar'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import New from './pages/New'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <Navbar/>
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/trending' element={<MovieList/>}/>
        <Route path='/new' element={<New/>}/>
        <Route path='*' element={<h1>this is wrong path , please go back</h1>}/>
       </Routes>
       <hr /><hr />
      <MovieList/>

    </>
  )
}

export default App
