import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Rooms from './components/Rooms'
import { themeContext } from './components/ThemeContext'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
function App() {
  const [theme, setTheme] = useState(false)

  return (
    <>
      <themeContext.Provider value={{ theme, setTheme }}>
        <BrowserRouter>
        <Routes>
          <Route path='/' element={<><Navbar /><Home /></>}></Route>
          <Route path='/rooms' element={<><Navbar /><Rooms /></>}></Route>
        </Routes>
        </BrowserRouter>
      </themeContext.Provider>
    </>
  )
}

export default App
