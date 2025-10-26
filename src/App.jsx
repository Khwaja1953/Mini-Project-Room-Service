import { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Rooms from './components/Rooms'
import { themeContext } from './components/ThemeContext'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
function App() {
  const [theme, setTheme] = useState(false)
  const isInitialRender = useRef(true);
  useEffect(()=>{
    if(isInitialRender.current){
      const savedTheme = localStorage.getItem("theme");
      if(savedTheme)setTheme(savedTheme === 'true');
      isInitialRender.current = false
    }
    else{
      localStorage.setItem("theme", theme)
    }
  },[theme])


  return (
    <>
      <themeContext.Provider value={{ theme, setTheme }}>
        <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/rooms' element={<Rooms />}></Route>
        </Routes>
        </BrowserRouter>
      </themeContext.Provider>
    </>
  )
}

export default App
