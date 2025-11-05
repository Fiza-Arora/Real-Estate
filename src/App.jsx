// import About from "./components/About"
// import Contact from "./components/Contact"
// import Footer from "./components/Footer"
// import Header from "./components/Header"
import Home from "./components/Home"
// import ProductIdpage from "./components/ProductIdpage"
// import Projects from "./components/Projects"
// import Testimonials from "./components/Testimonials"
import { BrowserRouter,Route,Routes } from "react-router-dom"
import ProductIdpage from "./components/ProductIdpage"


function App() {
  

  return (
    <div className="w-full overflow-hidden">

    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/projects/:id" element={<ProductIdpage/>}/>
    </Routes>
    </BrowserRouter>
    </div>
  )
}


export default App
