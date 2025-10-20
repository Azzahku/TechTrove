import React, { useEffect, useState } from 'react';
import api from './utils/api';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Auth from './components/Auth';
import './App.css';

export default function App(){
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('rec_cart_v1')||'{}'); } catch { return {}; }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(()=>{ fetchProducts(); }, []);
  useEffect(()=>{ localStorage.setItem('rec_cart_v1', JSON.stringify(cart)); }, [cart]);

  async function fetchProducts(){
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) { console.error(err); }
  }

  const categories = ['All', ...Array.from(new Set(products.map(p=>p.category)))];

  const visible = products.filter(p=>{
    const matchQ = (p.title + p.description).toLowerCase().includes(query.toLowerCase());
    const matchC = category==='All' || p.category===category;
    return matchQ && matchC;
  });

  function addToCart(product, qty=1){
    setCart(prev => {
      const copy = {...prev};
      if(copy[product.id]) copy[product.id].qty = Math.min(product.stock, copy[product.id].qty + qty);
      else copy[product.id] = {...product, qty};
      return copy;
    });
  }

  function updateQty(id, qty){ setCart(prev=>{ const c={...prev}; if(!c[id]) return prev; c[id].qty = Math.max(1, Math.min(c[id].stock, qty)); return c; }); }
  function removeItem(id){ setCart(prev=>{ const c={...prev}; delete c[id]; return c; }); }
  function clearCart(){ setCart({}); }

  return (
    <div className="app">
      <header className="header">
        <div className="container header-inner">
          <h1 className="logo">Digi-Shop</h1>
          <div className="controls">
            <input className="search" placeholder="Cari produk..." value={query} onChange={e=>setQuery(e.target.value)} />
            <select className="select" value={category} onChange={e=>setCategory(e.target.value)}>
              {categories.map(c=> <option key={c} value={c}>{c}</option>)}
            </select>
            <button className="cart-btn" onClick={()=>setIsCartOpen(true)}>Keranjang ({Object.keys(cart).length})</button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero"><h2>Toko Digital — Paket Komplit</h2><p>Frontend React terhubung ke Backend Express + SQLite.</p></section>

        <section className="grid">
          {visible.map(p=> <ProductCard key={p.id} product={p} onAdd={()=>addToCart(p)} />)}
        </section>

        <footer style={{textAlign:'center',color:'#6b7280',marginTop:36}}>© {new Date().getFullYear()} Digi-Shop — Komplit</footer>
      </main>

      <Cart isOpen={isCartOpen} onClose={()=>setIsCartOpen(false)} cart={cart} onUpdateQty={updateQty} onRemove={removeItem} subtotal={Object.values(cart).reduce((s,i)=>s+i.price*i.qty,0)} onClear={clearCart} />
      <Auth onLogin={(u)=>setUser(u)} user={user} />
    </div>
  );
}
