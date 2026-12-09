import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import RouteScrollToTop from './components/RouteScrollToTop'
import WorkshopPage from './pages/WorkshopPage'
import ProsePage from './pages/ProsePage'

function App() {

  return (
    <>
      <BrowserRouter>
      <RouteScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/workshop" element={<WorkshopPage />} />
        <Route path="/prose" element={<ProsePage />} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
