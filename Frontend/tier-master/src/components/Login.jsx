import React, { useState } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Intentamos conectar con tu backend de Spring Boot
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      if (response.ok) {
        const userData = await response.json();
        login(userData); // Guardamos sesión en el Context
        navigate('/admin'); // ¡Al panel!
      } else {
        setError('Credenciales inválidas. Intenta con admin/admin.');
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* LOGO */}
        <div className="text-center mb-10 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex p-4 bg-blue-600 rounded-3xl shadow-lg shadow-blue-500/30 mb-4">
            <ShieldCheck size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tighter">TIER MASTER <span className="text-blue-500 text-sm border border-blue-500 px-2 py-0.5 rounded ml-1">PRO</span></h1>
          <p className="text-slate-400 mt-2 font-medium">Panel de Gestión Administrativa</p>
        </div>

        {/* CARD DE LOGIN */}
        <div className="bg-white rounded-[40px] p-10 shadow-2xl animate-in zoom-in duration-500">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase ml-2 tracking-widest">Usuario</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                <input 
                  required
                  type="text" 
                  placeholder="admin"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                  onChange={e => setCredentials({...credentials, username: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase ml-2 tracking-widest">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                <input 
                  required
                  type="password" 
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                  onChange={e => setCredentials({...credentials, password: e.target.value})}
                />
              </div>
            </div>

            {error && (
              <p className="text-rose-500 text-sm font-bold text-center bg-rose-50 py-2 rounded-xl animate-bounce">
                {error}
              </p>
            )}

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-600 shadow-xl transition-all active:scale-95 disabled:bg-slate-300"
            >
              {loading ? "VERIFICANDO..." : "ENTRAR AL SISTEMA"}
            </button>
          </form>
        </div>

        <p className="text-center text-slate-500 mt-8 text-xs font-medium">
          Sistema Protegido por Spring Security & BCrypt
        </p>
      </div>
    </div>
  );
};

export default Login;