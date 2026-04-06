const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="flex justify-between p-6 bg-white shadow-sm">
      <div className="font-black text-xl">TIER MASTER</div>
      <div className="flex gap-4 items-center">
        {user?.role === 'ADMIN' && (
          <Link to="/admin" className="text-blue-600 font-bold">Panel Admin</Link>
        )}
        {user ? (
          <button onClick={logout} className="bg-slate-100 px-4 py-2 rounded-xl text-sm">Salir</button>
        ) : (
          <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm">Entrar</Link>
        )}
      </div>
    </nav>
  );
};