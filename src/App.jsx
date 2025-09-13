import { Route, Routes } from 'react-router-dom'
import './App.css'
import History from './Pages/History'
import LandingPage from './Pages/LandingPage'
import PageNoteFound from './Pages/PageNoteFound'
import ResumeGenerator from './Pages/ResumeGenerator'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Form from './Pages/Form'
import { ToastContainer } from 'react-toastify';

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/history" element={<History />} />
        <Route path="/form" element={<Form />} />
        <Route path="/resumegenerator" element={<ResumeGenerator />} />
        <Route path="*" element={<PageNoteFound />} />
      </Routes>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={5000}      
        theme="light"      
      />
    </>
  )
}

export default App
