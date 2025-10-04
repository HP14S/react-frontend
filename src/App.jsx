import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import LandingPage from './pages/LandingPage'
import Resumegenerator from './pages/Resumegenerator'
import Form from './pages/Form'
import History from './pages/History'
import Pagenotfound from './pages/Pagenotfound'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/resumegenerator" element={<Resumegenerator />} />
        <Route path="/form" element={<Form />} />
        <Route path="/History" element={<History />} />
        <Route path="/pagenotfound" element={<Pagenotfound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
