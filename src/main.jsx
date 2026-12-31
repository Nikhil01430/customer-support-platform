import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router"
import Layout from './components/layout.jsx'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Layout>
  <App />
  </Layout>
</BrowserRouter>
)
