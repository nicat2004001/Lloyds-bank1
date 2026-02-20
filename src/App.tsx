import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './libs/auth'
import Password from './screens/Password'
import Home from './screens/Home'
import Payments from './screens/Payments'
import Payees from './screens/Payees'
import Cards from './screens/Cards'
import CardDetails from './screens/CardDetails'
import Settings from './screens/Settings'
import Profile from './screens/Profile'
import Transactions from './screens/Transactions'
import Admin from './screens/Admin'
import Layout from './components/Layout'

function App() {
  const { isAuthenticated, isAdmin } = useAuth()

  return (
    <Routes>
      <Route path="/password" element={!isAuthenticated ? <Password /> : <Navigate to="/" />} />
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Layout>
              <Home />
            </Layout>
          ) : (
            <Navigate to="/password" />
          )
        }
      />
      <Route
        path="/payments"
        element={
          isAuthenticated ? (
            <Layout>
              <Payments />
            </Layout>
          ) : (
            <Navigate to="/password" />
          )
        }
      />
      <Route
        path="/payees"
        element={
          isAuthenticated ? (
            <Layout>
              <Payees />
            </Layout>
          ) : (
            <Navigate to="/password" />
          )
        }
      />
      <Route
        path="/cards"
        element={
          isAuthenticated ? (
            <Layout>
              <Cards />
            </Layout>
          ) : (
            <Navigate to="/password" />
          )
        }
      />
      <Route
        path="/cards/:id"
        element={
          isAuthenticated ? (
            <Layout>
              <CardDetails />
            </Layout>
          ) : (
            <Navigate to="/password" />
          )
        }
      />
      <Route
        path="/settings"
        element={
          isAuthenticated ? (
            <Layout>
              <Settings />
            </Layout>
          ) : (
            <Navigate to="/password" />
          )
        }
      />
      <Route
        path="/profile"
        element={
          isAuthenticated ? (
            <Layout>
              <Profile />
            </Layout>
          ) : (
            <Navigate to="/password" />
          )
        }
      />
      <Route
        path="/transactions"
        element={
          isAuthenticated ? (
            <Layout>
              <Transactions />
            </Layout>
          ) : (
            <Navigate to="/password" />
          )
        }
      />
      <Route
        path="/admin"
        element={
          isAuthenticated && isAdmin ? (
            <Layout>
              <Admin />
            </Layout>
          ) : isAuthenticated ? (
            <Navigate to="/" />
          ) : (
            <Navigate to="/password" />
          )
        }
      />
    </Routes>
  )
}

export default App
