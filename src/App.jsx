import React, {useState} from 'react'
import Navbar from './components/Navbar'
import AppRoutes from './components/AppRoutes'
import Footer from './components/Footer'
const App = () => {
  const [darkTheme, setDarkTheme] = useState(false);
  return (
    <div className={darkTheme ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 text-black dark:bg-gray-800 dark:text-white">
        <Navbar   theme={darkTheme} setTheme={setDarkTheme}/>
        <AppRoutes/>
        <Footer/>
      </div>
    </div>
  )
}

export default App