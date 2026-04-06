import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, User, Mail, ShieldPlus, ArrowRight } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return setError('Las contraseñas no coinciden');
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password
        }),
      });

      if (response.ok) {
        navigate('/login', { state: { message: '¡Cuenta creada con éxito! Ya puedes iniciar sesión.' } });
      } else {
        const data = await response.json();
        setError(data.message || 'Error al registrar usuario');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-emerald-500 rounded-3xl shadow-lg shadow-emerald-500/20 mb-4">
            <ShieldPlus size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tighter">UNIRSE A TIER MASTER</h1>
          <p className="text-slate-400 mt-2 font-medium">Crea tu cuenta administrativa</p>
        </div>

        <div className="bg-white rounded-[40px] p-10 shadow-2xl animate-in fade-in zoom-in duration-500">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Nombre de Usuario</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input required type="text" placeholder="ej. admin_pro" className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-bold"
                  onChange={e => setFormData({...formData, username: e.target.value})} />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Email Corporativo</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input required type="email" placeholder="admin@tiermaster.com" className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-bold"
                  onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Contraseña</label>
                <input required type="password" placeholder="••••" className="w-full px-4 py-3 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-sm"
                  onChange={e => setFormData({...formData, password: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Repetir</label>
                <input required type="password" placeholder="••••" className="w-full px-4 py-3 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-sm"
                  onChange={e => setFormData({...formData, confirmPassword: e.target.value})} />
              </div>
            </div>

            {error && <p className="text-rose-500 text-[11px] font-bold text-center bg-rose-50 py-2 rounded-xl">{error}</p>}

            <button disabled={loading} type="submit" className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-black text-lg hover:bg-emerald-600 shadow-xl shadow-emerald-500/20 transition-all active:scale-95 disabled:bg-slate-300 flex items-center justify-center gap-2">
              {loading ? "REGISTRANDO..." : "CREAR CUENTA"} <ArrowRight size={20} />
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/login" className="text-slate-400 text-sm font-bold hover:text-emerald-500 transition-colors">
              ¿Ya tienes cuenta? Inicia sesión aquí
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;