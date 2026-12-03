import { useState } from 'react';
import { useDemoSession } from './store';

const products = [
  { id: 'focus', name: 'Focus Headphones', collection: 'Audio', price: 149, color: '#8c79ef', symbol: '◉', description: 'Over-ear wireless headphones with active noise cancellation and a 30-hour battery.' },
  { id: 'arc', name: 'Arc Desk Lamp', collection: 'Workspace', price: 89, color: '#74d5de', symbol: '◒', description: 'A dimmable desk light with adjustable color temperature and a machined aluminum arm.' },
  { id: 'key', name: 'Key 75', collection: 'Workspace', price: 129, color: '#7c9eec', symbol: '▦', description: 'A compact mechanical keyboard with quiet tactile switches and programmable shortcuts.' },
  { id: 'pulse', name: 'Pulse Speaker', collection: 'Audio', price: 79, color: '#ebb38d', symbol: '◍', description: 'A portable Bluetooth speaker with 12 hours of playback and stereo pairing.' },
];

const initial = { page: 'Home', account: null, cart: {}, query: '', collection: 'All', selected: null, receipt: null, sort: 'Featured', notifications: false };
const usd = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
const pages = ['Home', 'Browse', 'Cart', 'Profile'];

export default function Commerce({ mobile }) {
  const [state, change] = useDemoSession(mobile ? 'mobile' : 'web', initial);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { page, account, cart, query, collection, selected, receipt } = state;
  const filtered = products.filter((product) =>
    (collection === 'All' || collection === product.collection) &&
    `${product.name} ${product.description}`.toLowerCase().includes(query.trim().toLowerCase()));
  if (state.sort === 'Price ascending') filtered.sort((left, right) => left.price - right.price);
  if (state.sort === 'Price descending') filtered.sort((left, right) => right.price - left.price);
  const current = products.find((product) => product.id === selected);
  const quantity = Object.values(cart).reduce((sum, value) => sum + value, 0);
  const total = products.reduce((sum, product) => sum + product.price * (cart[product.id] ?? 0), 0);
  const add = (id, amount) => change(({ cart }) => ({ cart: { ...cart, [id]: Math.max(0, (cart[id] ?? 0) + amount) }, receipt: null }));
  const go = (next) => change({ page: next, selected: null });

  function signIn(event) {
    event.preventDefault();
    change({ account: { name: name.trim(), email: email.trim() }, page: 'Profile' });
  }

  return (
    <div className={`commerce-device ${mobile ? 'commerce-phone' : 'commerce-browser'}`}>
      <div className="device-chrome">{mobile ? 'Orbit Supply' : 'orbit-supply.example / storefront'}</div>
      <div className="commerce-screen">
        <nav className="demo-tabs" aria-label="Orbit Supply">
          {pages.map((tab) => <button type="button" aria-pressed={page === tab} key={tab} onClick={() => go(tab)}>{tab}{tab === 'Cart' && quantity ? ` (${quantity})` : ''}</button>)}
        </nav>

        {page === 'Home' && <div className="shop-home">
          <p className="demo-caption">Orbit Supply</p>
          <h2>{account ? `Welcome, ${account.name}.` : 'Tools for a better workday.'}</h2>
          <p>Explore a sample collection of desk and audio essentials.</p>
          <button className="demo-primary" type="button" onClick={() => go('Browse')}>Browse collection</button>
          {!account && <button type="button" onClick={() => go('Profile')}>Sign in as a demo shopper</button>}
        </div>}

        {page === 'Browse' && (current ? <article className="demo-panel">
          <button type="button" onClick={() => change({ selected: null })}>Back to products</button>
          <div className="product-art" style={{ '--product-color': current.color }} aria-hidden="true">{current.symbol}</div>
          <h2>{current.name}</h2><p>{current.description}</p><strong>{usd(current.price)}</strong>
          <button className="demo-primary" type="button" onClick={() => add(current.id, 1)}>Add to cart</button>
          <p role="status">{cart[current.id] ?? 0} in cart</p>
        </article> : <>
          <div className="demo-fields">
            <label>Search products<input type="search" value={query} onChange={(e) => change({ query: e.target.value })} /></label>
            <label>Collection<select value={collection} onChange={(e) => change({ collection: e.target.value })}>{['All','Audio','Workspace'].map((item) => <option key={item}>{item}</option>)}</select></label>
            {!mobile && <label>Sort by<select value={state.sort} onChange={(event) => change({ sort: event.target.value })}>{['Featured','Price ascending','Price descending'].map((value) => <option key={value}>{value}</option>)}</select></label>}
          </div>
          <div className="demo-grid">
            {filtered.map((product) => <button className="product-tile" type="button" key={product.id} onClick={() => change({ selected: product.id })}>
              <span className="product-art" style={{ '--product-color': product.color }} aria-hidden="true">{product.symbol}</span>
              <strong>{product.name}</strong><span>{usd(product.price)}</span>
            </button>)}
          </div>
          {!filtered.length && <p role="status">No products match your search.</p>}
        </>)}

        {page === 'Cart' && <div className="demo-panel">
          <h2>Your cart</h2>
          {!quantity && !receipt && <p>Your cart is empty.</p>}
          {products.filter(({ id }) => cart[id]).map((product) => <div className="demo-row" key={product.id}>
            <div><strong>{product.name}</strong><p>{usd(product.price * cart[product.id])}</p></div>
            <div className="demo-actions"><button type="button" aria-label={`Remove one ${product.name}`} onClick={() => add(product.id, -1)}>−</button><span>{cart[product.id]}</span><button type="button" aria-label={`Add one ${product.name}`} onClick={() => add(product.id, 1)}>+</button></div>
          </div>)}
          {!!quantity && <><strong>Total {usd(total)}</strong><button className="demo-primary" type="button" onClick={() => change({ cart: {}, receipt: { quantity, total } })}>Place sample order</button></>}
          {receipt && <p role="status">Sample order complete · {receipt.quantity} items · {usd(receipt.total)}{mobile && state.notifications ? ' · Order notification shown' : ''}</p>}
        </div>}

        {page === 'Profile' && (account ? <div className="demo-panel">
          <h2>Shopper profile</h2><strong>{account.name}</strong><p>{account.email}</p>
          {mobile && <label className="demo-checkbox"><input type="checkbox" checked={state.notifications} onChange={(event) => change({ notifications: event.target.checked })} /> Enable sample order notifications</label>}
          <button type="button" onClick={() => change({ account: null, notifications: false })}>Sign out</button>
        </div> : <form className="demo-panel" onSubmit={signIn}>
          <h2>Demo sign-in</h2><p>Use a sample name and email. Accounts are stored in this browser session.</p>
          <label>Display name<input required pattern={'.*\\S.*'} value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Sample email<input required type="email" placeholder="shopper@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <button type="submit" className="demo-primary">Continue to profile</button>
        </form>)}
      </div>
    </div>
  );
}
