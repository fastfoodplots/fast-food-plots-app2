import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import AuthAndProfileGate, { withAuthProvider } from './features/account/AuthProfile'

function Home() {
  return <div className="p-6 text-xl">Welcome to Fast Food Plots</div>
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/account" element={<AuthAndProfileGate />} />
      </Routes>
    </BrowserRouter>
  )
}

const Root = withAuthProvider(AppRoutes)
ReactDOM.createRoot(document.getElementById('root')!).render(<Root />)
