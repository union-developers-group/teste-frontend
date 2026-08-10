import './App.scss'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.tsx'
import ProfileDetails from './pages/ProfileDetails.tsx'

function App() {
   return (
    <Router>              
      
        <Routes>        
        <Route path="/" element={<Home />} /> 
        <Route path="/profiledetails/:id" element={<ProfileDetails />} />        
        </Routes>
         
    </Router>
  )
}

export default App
