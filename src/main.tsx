import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Signin from './pages/Auth/SignIn/SignIn.tsx'
import SignUp from './pages/Auth/SignUp/SignUp.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/auth/sign-in' element={<Signin />} />
        <Route path='/auth/sign-up' element={<SignUp />} />
        <Route path='/' element={<App />} />
      </Routes>
    </BrowserRouter>


  </StrictMode>,
)
