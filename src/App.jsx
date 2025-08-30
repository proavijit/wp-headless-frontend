// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/ui/Navbar"
import HomePage from "./components/pages/HomePage"
import Blog from "./components/ui/Blog"
import About from "./components/pages/About"
import SinglePost from "./components/pages/SinglePost"
import Contact from "./components/pages/Contact"

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<SinglePost />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  )
}

export default App
