import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './AuthContext'; // Importante
import ProtectedRoute from './ProtectedRoute'; // Importante
import ProductList from './components/ProductList';
import Storefront from './components/Storefront';
import Login from './components/Login';
import Register from './components/Register';
import AdminPanel from './components/AdminPanel'; // Tu panel responsive

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Storefront />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route 
            path="/admin" 
            element={
              <ProtectedRoute requiredRole="ADMIN">
                {/* Usamos AdminPanel porque contiene el Sidebar y la lógica responsive */}
                <AdminPanel /> 
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;