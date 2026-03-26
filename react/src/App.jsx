import { Route, Routes } from 'react-router-dom'
import Navbar from './components/navbar'
import About from './pages/about'
import Contact from './pages/contact'
import Project from './pages/project'
import Home from './pages/home'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/project" element={<Project />} />
      </Routes>

    </>
  )
}

export default App
