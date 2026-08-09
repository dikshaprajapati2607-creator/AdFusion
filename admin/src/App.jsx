import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Home from './pages/Home'
import AddCategory from './pages/AddCategory'
import AddState from './pages/AddState'
import AddCity from './pages/AddCity'
import UpdateCategory from './pages/UpdateCategory'
import UpdateState from './pages/UpdateState'
import UpdateCity from './pages/UpdateCity'
import Users from './pages/Users'
import Marketers from './pages/Marketers'
import Projects from './pages/Projects'
import SubCategory from './pages/AddSubCategory'
import UpdateSubCategory from './pages/UpdateSubCategory'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"              element={<Home />} />
        <Route path="/category"     element={<AddCategory />} />
        <Route path="/state"        element={<AddState />} />
        <Route path="/city"         element={<AddCity />} />
        <Route path="/updcat/:id"   element={<UpdateCategory />} />
        <Route path="/updstate/:id" element={<UpdateState />} />
        <Route path="/updcity/:id"  element={<UpdateCity />} />
        <Route path="/users"        element={<Users />} />
        <Route path="/marketers"    element={<Marketers />} />
        <Route path="/projects"     element={<Projects />} />
        <Route path="/subcategory"  element={<SubCategory />} />
        <Route path="/updsubcat/:id" element={<UpdateSubCategory />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
