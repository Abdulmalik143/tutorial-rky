import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles/App.css'
import MainLayout from './layouts/MainLayout'
import ProtectedRoute from './routes/ProtectedRoute'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Services from './pages/Services'
import Login from './pages/Login'
import NotFound from './pages/NotFound'

function App() {

  return (

    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>

          <Route path='*' element={<NotFound />} />

          <Route index element={<Home />} />

          <Route path="about" element={<About />} />

          <Route path="contact" element={<Contact />} />

          <Route path="login" element={<Login />} />

          {/* مسار محمي: يتطلب تسجيل الدخول */}
          <Route element={<ProtectedRoute />}>
            <Route path="services" element={<Services />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>

  )
}

export default App
