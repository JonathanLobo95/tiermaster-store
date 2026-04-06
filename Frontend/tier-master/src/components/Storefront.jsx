import React, { useEffect, useState } from 'react';
import { ShoppingBag, Search, ChevronRight, Instagram, Facebook, X, MessageCircle, Send } from 'lucide-react';
import { Link } from 'react-router-dom'; 
import { useAuth } from '../AuthContext';


const Storefront = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { user } = useAuth();
  
  // ESTADOS PARA FAQ Y CHATBOT
  const [openFaq, setOpenFaq] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: 'bot', text: '¡Hola! Soy el asistente de Tier Master. ¿En qué puedo ayudarte?' }
  ]);


  const faqs = [
    { q: "¿Cómo realizo mi pedido?", a: "Una vez selecciones tus piezas, el sistema generará un resumen que podrás enviarnos vía Instagram DM para coordinar el pago y envío." },
    { q: "¿Cuáles son los métodos de pago?", a: "Aceptamos transferencia bancaria, PayPal y tarjetas de crédito a través de enlaces de pago seguros." },
    { q: "¿Cuánto tarda el envío?", a: "Nuestras piezas de alta gama se envían en un plazo de 24-48 horas, con un tiempo de entrega estimado de 3 a 5 días hábiles." }
  ];

  // --- LÓGICA DEL CHATBOT CON JAVA ---
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg = { role: 'user', text: chatMessage };
    setChatHistory(prev => [...prev, userMsg]);
    setChatMessage("");

    try {
      const response = await fetch('http://localhost:8080/api/bot/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: chatMessage })
      });
      const data = await response.json();
      setChatHistory(prev => [...prev, { role: 'bot', text: data.reply }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'bot', text: "Lo siento, mi conexión con el servidor de Java falló." }]);
    }
  };

  // --- FUNCIONES DEL CARRITO ---
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalCart = cart.reduce((acc, item) => acc + (item.sellingPrice * item.quantity), 0);

  const handleInstagramOrder = () => {
    const orderId = Math.floor(1000 + Math.random() * 9000);
    const orderDetails = cart.map(item => `${item.quantity}x ${item.name}`).join(', ');
    const message = `¡Hola! Me interesa realizar un pedido (ID: #${orderId}). Productos: ${orderDetails}. Total: $${totalCart.toFixed(2)}`;
    navigator.clipboard.writeText(message);
    alert(`Resumen de pedido #${orderId} copiado. Pégalo en Instagram.`);
    window.open('https://www.instagram.com/tu_usuario/', '_blank');
  };

 useEffect(() => {
  fetch('http://localhost:8080/api/products')
    .then(res => res.json())
    .then(data => {
      setProducts(data);
      setLoading(false);
    });
}, []);

const chatEndRef = React.useRef(null);

useEffect(() => {
  chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [chatHistory]);

  if (loading) return <div className="h-screen flex items-center justify-center text-xs tracking-[0.3em] uppercase animate-pulse">Cargando...</div>;

  return (
    <div className="bg-[#FCFCFC] min-h-screen font-serif text-[#1A1A1A]">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
  <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
    
    {/* IZQUIERDA: Enlaces de navegación */}
    <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.2em]">
      <a href="#" className="hover:text-slate-400 transition-colors">Colección</a>
      {user?.role === 'ADMIN' && (
        <Link to="/admin" className="text-blue-600 font-bold hover:text-blue-800 transition-colors flex items-center gap-1">
          <ShieldCheck size={14} /> Panel Admin
        </Link>
      )}
    </div>

    {/* CENTRO: Logo */}
    <h1 className="text-2xl font-light tracking-[0.4em] uppercase">TIER MASTER</h1>

    {/* DERECHA: Acciones (Search, Cart, Auth) */}
    <div className="flex items-center gap-6">
      <div className="hidden lg:flex items-center gap-4 border-r border-slate-200 pr-6 mr-2">
        {!user ? (
          <>
            <Link to="/login" className="text-[10px] uppercase tracking-widest hover:text-slate-400">Entrar</Link>
            <Link to="/register" className="text-[10px] uppercase tracking-widest bg-black text-white px-4 py-2 rounded-full hover:bg-slate-800 transition-all">Unirse</Link>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest text-slate-400">Hola,</span>
            <span className="text-[10px] uppercase tracking-widest font-bold">{user.username}</span>
          </div>
        )}
      </div>

      <Search size={20} strokeWidth={1.5} className="text-slate-400 cursor-pointer hover:text-black transition-colors" />
      
      <div className="relative cursor-pointer" onClick={() => setIsCartOpen(true)}>
        <ShoppingBag size={20} strokeWidth={1.5} />
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-black text-white text-[8px] w-4 h-4 flex items-center justify-center rounded-full">
            {cart.reduce((acc, item) => acc + item.quantity, 0)}
          </span>
        )}
      </div>
    </div>
  </div>
</nav>

      {/* HERO SECTION */}

      <header className="pt-32 pb-16 px-8 text-center max-w-4xl mx-auto font-sans">

        <span className="text-[10px] tracking-[0.5em] text-slate-400 uppercase mb-4 block">Nueva Temporada 2026</span>

        <h2 className="text-5xl md:text-7xl font-light leading-tight mb-8 tracking-tight">Redefiniendo la elegancia cotidiana.</h2>

        <div className="h-[1px] w-20 bg-black mx-auto"></div>

      </header>

       {/* GRID DE PRODUCTOS */}

      <main className="max-w-7xl mx-auto px-8 pb-32">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">

          {products.map((product) => (

            <div key={product.id} className="group cursor-pointer" onClick={() => setSelectedProduct(product)}>

              <div className="relative aspect-[3/4] bg-white overflow-hidden mb-6 border border-slate-50 shadow-sm transition-all duration-700 group-hover:shadow-xl">
        <img 
          src={product.imageUrl || product.image || 'https://placehold.co/400x500?text=No+Image'} 
          className="w-full h-full object-contain p-8 transition-transform duration-1000 group-hover:scale-110"
          alt={product.name}
          onError={(e) => {
            e.target.src = 'https://placehold.co/400x500?text=Error+al+cargar';
            e.target.onerror = null; // Evita bucle si la imagen de error también falla
          }}
        />

                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">

                  <button

                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}

                    className="bg-white text-black text-[10px] uppercase tracking-[0.2em] px-8 py-4 shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform hover:bg-black hover:text-white"

                  >

                    Añadir al Carrito

                  </button>

                </div>

              </div>

              <div className="text-center">

                <h3 className="text-sm tracking-widest uppercase mb-2 font-medium">{product.name}</h3>

                <p className="text-lg font-light text-slate-400 italic mb-3">${product.sellingPrice}</p>

                <div className="flex justify-center items-center text-[10px] uppercase tracking-[0.2em] text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">

                    Ver Detalles <ChevronRight size={12} />

                </div>

              </div>

            </div>

          ))}

        </div>

      </main>

      {/* MODAL PRODUCTO (Mejorado) */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/10 backdrop-blur-sm p-4">
          <div className="bg-white max-w-4xl w-full rounded-2xl p-8 md:p-12 relative flex flex-col md:flex-row gap-12 shadow-2xl">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-6 right-6 hover:rotate-90 transition-transform"><X size={28} /></button>
            <div className="w-full md:w-1/2 aspect-square bg-slate-50 rounded-xl overflow-hidden">
                <img src={selectedProduct.imageUrl || selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-contain p-8" />
            </div>
            <div className="flex flex-col justify-center flex-1">
              <span className="uppercase tracking-[0.4em] text-[10px] text-slate-400 mb-2">High-End Collection</span>
              <h2 className="text-3xl mb-4">{selectedProduct.name}</h2>
              <p className="text-2xl font-light mb-8">${selectedProduct.sellingPrice}</p>
              <button onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }} className="bg-black text-white py-4 uppercase tracking-[0.2em] text-xs hover:bg-slate-800 transition-colors">Añadir al carrito</button>
            </div>
          </div>
        </div>
      )}

      {/* SECCIÓN PREGUNTAS FRECUENTES */}
      <section className="max-w-3xl mx-auto px-8 py-32 border-t border-slate-100">
        <h3 className="text-xs tracking-[0.4em] uppercase text-center mb-16 text-slate-400">Preguntas Frecuentes</h3>
        <div className="space-y-8 font-sans">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-slate-50 pb-6 cursor-pointer" onClick={() => setOpenFaq(openFaq === index ? null : index)}>
              <div className="flex justify-between items-center">
                <h4 className="text-sm uppercase tracking-widest">{faq.q}</h4>
                <span className="text-xl font-light">{openFaq === index ? '−' : '+'}</span>
              </div>
              {openFaq === index && <p className="mt-4 text-slate-500 font-light leading-relaxed">{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* BOTÓN FLOTANTE CHATBOT */}
      <div className="fixed bottom-8 left-8 z-[200]">
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="bg-black text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform"
        >
          {isChatOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </button>

        {isChatOpen && (
          <div className="absolute bottom-20 left-0 w-80 bg-white shadow-2xl rounded-2xl overflow-hidden border border-slate-100 animate-in slide-in-from-bottom-5">
            <div className="bg-black p-4 text-white text-[10px] uppercase tracking-widest">Asistente Virtual</div>
            <div className="h-64 overflow-y-auto p-4 space-y-4 font-sans text-sm">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-xl ${msg.role === 'user' ? 'bg-slate-100' : 'bg-black text-white text-[12px]'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendMessage} className="p-4 border-t flex gap-2">
              <input 
                type="text" 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Escribe tu duda..." 
                className="flex-1 text-xs outline-none"
              />
              <button type="submit" className="text-black"><Send size={18} /></button>
            </form>
          </div>
        )}
      </div>

      {/* CARRITO (SIDEBAR) */}
      <div className={`fixed inset-0 z-[150] transition-opacity duration-500 ${isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
        <div className={`absolute right-0 top-0 h-screen w-full max-w-md bg-white shadow-2xl transition-transform duration-500 transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-8 h-full flex flex-col font-sans">
            <div className="flex justify-between items-center mb-12 border-b pb-6">
              <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-400">Tu Bolsa ({cart.length})</h2>
              <button onClick={() => setIsCartOpen(false)}><X size={20}/></button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-8">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-6 items-center border-b border-slate-50 pb-6">
                  <div className="w-20 h-24 bg-slate-50 rounded-xl flex-shrink-0">
                    <img src={item.imageUrl || item.image} className="w-full h-full object-contain p-2" alt={item.name}/>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[11px] uppercase tracking-widest font-bold">{item.name}</h4>
                    <p className="text-sm text-slate-400">${item.sellingPrice}</p>
                    <div className="flex justify-between mt-2 text-[10px] text-slate-400 uppercase">
                      <span>Cant: {item.quantity}</span>
                      <button onClick={() => removeFromCart(item.id)} className="text-rose-400">Eliminar</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="border-t border-slate-100 pt-8">
                <div className="flex justify-between items-end mb-8">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400">Total</span>
                  <span className="text-2xl font-light">${totalCart.toFixed(2)}</span>
                </div>
                <button onClick={handleInstagramOrder} className="w-full bg-black text-white py-6 text-[11px] uppercase tracking-[0.3em] hover:bg-slate-800 flex items-center justify-center gap-2">
                  <Instagram size={14} /> Finalizar Pedido
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

       {/* FOOTER */}

      <footer className="border-t border-slate-100 py-20 px-8 bg-white">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">

            <div className="text-center md:text-left">

                <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-slate-800">Newsletter</h4>

                <div className="flex border-b border-black py-2">

                    <input type="email" placeholder="SU EMAIL" className="bg-transparent outline-none text-[10px] uppercase tracking-widest w-64" />

                    <button className="text-[10px] font-bold uppercase tracking-widest">Unirse</button>

                </div>

            </div>

            <div className="flex gap-8">

                <Instagram size={18} className="text-slate-400 hover:text-black cursor-pointer" />

                <Facebook size={18} className="text-slate-400 hover:text-black cursor-pointer" />

            </div>

            <p className="text-[10px] tracking-[0.2em] text-slate-400 uppercase">

                © 2026 TIER MASTER. Calidad Superior.

            </p>

        </div>

      </footer>
      
    </div>
  );
};

export default Storefront;