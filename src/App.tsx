import { NavLink, Route, Routes } from 'react-router-dom'
import { Dashboard } from './pages/Dashboard'
import { TicketDetails } from './pages/TicketDetails'
import { Tickets } from './pages/Tickets'
import { Toaster } from 'react-hot-toast'

function App() {
  return (
    <div className="app">
      <Toaster position="top-right" />
      <nav className="app-nav">
        <NavLink to="/" end className="app-nav__brand">
          TechFlow
        </NavLink>
        <NavLink to="/" end className="app-nav__link">
          Dashboard
        </NavLink>
        <NavLink to="/tickets" className="app-nav__link">
          Tickets
        </NavLink>
      </nav>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/tickets/:id" element={<TicketDetails />} />
        </Routes>
      </main>
    </div>
    
  )
}

export default App
