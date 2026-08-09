import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Profile from './pages/profile'
import AddProject from './pages/AddProject'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import AddQuotation from './pages/AddQuotation'
import MyProjects from './pages/MyProjects'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'
import SavedProjects from './pages/SavedProjects'
import LikedProjects from './pages/LikedProjects'
import MyProposals from './pages/MyProposals'
import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home></Home>} />
          <Route path="/register" element={<Register></Register>} />
          <Route path="/login" element={<Login></Login>} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/add-project" element={<AddProject />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
          <Route path="/addQuotation/:id" element={<AddQuotation />} />
          <Route path="/my-projects" element={<MyProjects />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/saved-projects" element={<SavedProjects />} />
          <Route path="/liked-projects" element={<LikedProjects />} />
          <Route path="/my-proposals" element={<MyProposals />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
