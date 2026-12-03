import { useEffect, useMemo, useRef, useState } from 'react';

const games = [
  { id: 1, title: 'ASTRO RUNNER', edition: 'Galaxy Edition', price: 59.99, oldPrice: 69.99, genre: 'Adventure', rating: 4.9, badge: 'TOP SELLER', accent: '#4f7cff', image: 'linear-gradient(145deg,#091a43 0%,#315dd5 48%,#a9c9ff 100%)' },
  { id: 2, title: 'CYBER HORIZON', edition: 'Complete Edition', price: 49.99, oldPrice: 79.99, genre: 'Action', rating: 4.8, badge: '-35%', accent: '#ff4d78', image: 'linear-gradient(145deg,#240b38 0%,#7c2dd1 48%,#ff5f8f 100%)' },
  { id: 3, title: 'MYTHIC REALMS', edition: 'Deluxe Edition', price: 69.99, oldPrice: null, genre: 'RPG', rating: 4.9, badge: 'NEW', accent: '#d49a36', image: 'linear-gradient(145deg,#25220e 0%,#8d6a25 52%,#e6c67a 100%)' },
  { id: 4, title: 'RACING ELITE', edition: 'Ultimate Edition', price: 39.99, oldPrice: 59.99, genre: 'Racing', rating: 4.7, badge: 'SAVE 30%', accent: '#19b7d1', image: 'linear-gradient(145deg,#071d27 0%,#087ea0 52%,#62dff2 100%)' },
  { id: 5, title: 'SHADOW OF DUSK', edition: 'Standard Edition', price: 44.99, oldPrice: 59.99, genre: 'Action', rating: 4.6, badge: 'SALE', accent: '#7d57ff', image: 'linear-gradient(145deg,#110c22 0%,#3b2269 52%,#9c77db 100%)' },
  { id: 6, title: 'ISLAND STORIES', edition: 'Family Edition', price: 29.99, oldPrice: null, genre: 'Family', rating: 4.8, badge: 'POPULAR', accent: '#24b78f', image: 'linear-gradient(145deg,#0a382f 0%,#24a77b 52%,#f0cf72 100%)' },
  { id: 7, title: 'NEON STRIKER', edition: 'Champions Edition', price: 54.99, oldPrice: 69.99, genre: 'Sports', rating: 4.5, badge: 'LIMITED', accent: '#f06b25', image: 'linear-gradient(145deg,#25120a 0%,#c64e18 52%,#ffb15c 100%)' },
  { id: 8, title: 'VOID WALKER', edition: 'Dark Edition', price: 34.99, oldPrice: 49.99, genre: 'Horror', rating: 4.7, badge: '-30%', accent: '#8c35a5', image: 'linear-gradient(145deg,#120c21 0%,#4b1c72 52%,#bc65be 100%)' }
];

const categories = ['All Games', 'Action', 'Adventure', 'RPG', 'Racing', 'Sports', 'Family', 'Horror'];

function Logo() {
  return <div className="ps-logo" aria-label="Play Store"><span>P</span><span>S</span></div>;
}

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All Games');
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('nova-cart') || '[]'));
  const [cartOpen, setCartOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! I’m Nova, your game store assistant. How can I help you today?' }
  ]);
  const chatEnd = useRef(null);

  useEffect(() => localStorage.setItem('nova-cart', JSON.stringify(cart)), [cart]);
  useEffect(() => chatEnd.current?.scrollIntoView({ behavior: 'smooth' }), [messages, chatOpen]);

  const filtered = useMemo(() => games.filter(game => {
    const matchesCategory = category === 'All Games' || game.genre === category;
    const matchesSearch = `${game.title} ${game.edition} ${game.genre}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [category, query]);

  const cartCount = cart.length;
  const cartTotal = cart.reduce((sum, id) => sum + games.find(g => g.id === id).price, 0);

  const toggleCart = id => setCart(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);

  const sendMessage = event => {
    event.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    setMessages(current => [...current, { role: 'user', text }]);
    setChatInput('');

    const lower = text.toLowerCase();
    let reply = 'I can help with finding games, checking deals, or questions about an order. What would you like to know?';
    if (lower.includes('cart') || lower.includes('basket')) reply = `Your cart currently has ${cartCount} game${cartCount === 1 ? '' : 's'} with a total of $${cartTotal.toFixed(2)}.`;
    else if (lower.includes('recommend') || lower.includes('suggest')) reply = 'I recommend ASTRO RUNNER for adventure, MYTHIC REALMS for RPG fans, and RACING ELITE for fast-paced racing.';
    else if (lower.includes('sale') || lower.includes('deal')) reply = 'Today’s best deal is CYBER HORIZON, currently save 35%. You can also check the Deals category for more offers.';
    else if (lower.includes('refund') || lower.includes('return')) reply = 'Refund eligibility usually depends on the purchase status and refund policy. I can guide you, but I can’t process payments or refunds.';
    else if (lower.includes('checkout') || lower.includes('buy')) reply = 'Open the bag in the top-right corner to review your cart. Checkout is currently a demo and no payment is processed.';

    setTimeout(() => setMessages(current => [...current, { role: 'bot', text: reply }]), 450);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-main">
          <Logo />
          <nav className="nav" aria-label="Main navigation">
            <button className="nav-active">Store</button><button>Browse</button><button>Library</button>
          </nav>
          <label className="search"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search games" /></label>
          <button className="avatar">L</button>
          <button className="bag" onClick={() => setCartOpen(true)} aria-label="Open cart">🛍<b>{cartCount}</b></button>
        </div>
        <div className="subnav">
          {categories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">EXCLUSIVE RELEASE</span>
            <h1>ASTRO<br/><em>RUNNER</em></h1>
            <p>Race beyond the stars in an epic new adventure.</p>
            <div className="hero-actions"><button className="buy-now">Add to cart · $59.99</button><button className="circle-play" aria-label="Watch trailer">▶</button></div>
          </div>
          <div className="hero-art"><div className="planet"></div><div className="astronaut">◒</div></div>
        </section>

        <section className="store-section">
          <div className="section-title"><div><span>FEATURED</span><h2>{category === 'All Games' ? 'Games for you' : category}</h2></div><button>View all →</button></div>
          {filtered.length ? <div className="game-grid">
            {filtered.map(game => (
              <article className="game-card" key={game.id}>
                <div className="cover" style={{ background: game.image }}>
                  <span className="badge">{game.badge}</span>
                  <div className="game-art"><span>◆</span></div>
                </div>
                <div className="game-info">
                  <span className="genre">{game.genre}</span>
                  <h3>{game.title}</h3>
                  <p>{game.edition}</p>
                  <div className="price-row"><strong>${game.price.toFixed(2)}</strong>{game.oldPrice && <del>${game.oldPrice.toFixed(2)}</del>}<span>★ {game.rating}</span></div>
                  <button className={cart.includes(game.id) ? 'card-cart in-cart' : 'card-cart'} onClick={() => toggleCart(game.id)}>{cart.includes(game.id) ? '✓ In cart' : 'Add to cart'}</button>
                </div>
              </article>
            ))}
          </div> : <div className="empty">No games match “{query}”. Try another search.</div>}
        </section>

        <section className="deal-banner">
          <div><span>WEEKLY DEAL</span><h2>Save up to 50% on selected titles</h2></div><button>Explore deals →</button>
        </section>
      </main>

      {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-head"><h2>Your cart</h2><button onClick={() => setCartOpen(false)}>✕</button></div>
        <div className="cart-items">{cart.length ? cart.map(id => { const game = games.find(g => g.id === id); return <div className="cart-item" key={id}><div className="cart-thumb" style={{ background: game.image }}></div><div><strong>{game.title}</strong><span>${game.price.toFixed(2)}</span></div><button onClick={() => toggleCart(id)}>Remove</button></div>; }) : <p className="cart-empty">Your cart is ready for a new adventure.</p>}</div>
        {cart.length > 0 && <div className="cart-footer"><div><span>Estimated total</span><strong>${cartTotal.toFixed(2)}</strong></div><button onClick={() => alert('Demo checkout: no payment will be processed.')}>Checkout</button></div>}
      </aside></div>}

      <button className="chat-fab" onClick={() => setChatOpen(value => !value)} aria-label="Open AI support">✦<span>Nova</span></button>
      {chatOpen && <section className="chat-window">
        <header><div className="bot-icon">✦</div><div><strong>Nova Support</strong><span><i></i> Online</span></div><button onClick={() => setChatOpen(false)}>✕</button></header>
        <div className="chat-messages">{messages.map((message, index) => <div key={index} className={`message ${message.role}`}>{message.text}</div>)}<div ref={chatEnd}></div></div>
        <form onSubmit={sendMessage}><input value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder="Ask Nova anything…" /><button aria-label="Send">➤</button></form>
      </section>}
    </div>
  );
}
