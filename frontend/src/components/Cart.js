import React from 'react';

export default function Cart({ isOpen, onClose, cart, onUpdateQty, onRemove, subtotal, onClear }) {
  const items = Object.values(cart);
  if(!isOpen) return null;
  return (
    <aside className="cart-drawer" role="dialog" aria-label="Cart">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h3>Keranjang ({items.length})</h3>
        <div>
          <button onClick={onClear} className="ghost" style={{marginRight:8}}>Kosongkan</button>
          <button onClick={onClose} className="ghost">Tutup</button>
        </div>
      </div>

      <div className="items">
        {items.length===0 && <div style={{color:'#6b7280',marginTop:12}}>Keranjang kosong</div>}
        {items.map(i=>(
          <div className="cart-item" key={i.id}>
            <img src={i.image} alt={i.title} />
            <div style={{flex:1}}>
              <div style={{fontWeight:600}}>{i.title}</div>
              <div style={{color:'#6b7280',fontSize:13}}>USD {i.price}</div>
            </div>
            <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:8}}>
              <input type="number" min="1" max={i.stock} value={i.qty} onChange={e => onUpdateQty(i.id, parseInt(e.target.value)||1)} style={{width:64,padding:6,borderRadius:6,border:'1px solid #e6e6f0'}} />
              <button className="ghost" onClick={()=>onRemove(i.id)}>Hapus</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
          <div>Subtotal</div>
          <div>USD {subtotal.toFixed(2)}</div>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="primary" onClick={()=>alert('Mock checkout - implement backend to process payments')}>Checkout (Mock)</button>
        </div>
      </div>
    </aside>
  );
}
