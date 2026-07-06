import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCartStore } from '../store/cartStore'
import { useAuthStore } from '../store/authStore'
import { api } from '../lib/api'
import { useState } from 'react'

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart, totalPrice } = useCartStore()
  const { isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [address, setAddress] = useState('')
  const [placing, setPlacing] = useState(false)
  const [orderSuccess, setOrderSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    if (!address.trim()) {
      setError('Please enter a shipping address.')
      return
    }
    setPlacing(true)
    setError('')
    try {
      await api.createOrder({
        shipping_address: address,
        items: items.map(i => ({ product_id: i.product.id, quantity: i.quantity })),
      })
      clearCart()
      setOrderSuccess(true)
    } catch {
      setError('Failed to place order. Please try again.')
    } finally {
      setPlacing(false)
    }
  }

  if (orderSuccess) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '400px' }}>
        <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🎉</div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'var(--text)', marginBottom: '0.75rem' }}>Order Placed!</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Your order has been successfully placed. You'll receive a confirmation soon.</p>
        <Link to="/products" className="btn-primary">Continue Shopping <ArrowRight size={16} /></Link>
      </div>
    </div>
  )

  if (items.length === 0) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '400px' }}>
        <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🛒</div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'var(--text)', marginBottom: '0.75rem' }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn-primary">Start Shopping <ArrowRight size={16} /></Link>
      </div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: 'var(--text)', marginBottom: '2rem' }}>
        Your Cart ({items.length} {items.length === 1 ? 'item' : 'items'})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {items.map((item) => (
            <div key={item.product.id} className="card" style={{ padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
              {/* Image */}
              <div style={{ width: '80px', height: '80px', borderRadius: '0.5rem', overflow: 'hidden', background: 'var(--surface-3)', flexShrink: 0 }}>
                {item.product.image ? (
                  <img src={item.product.image} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem' }}>🛍️</div>
                )}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <Link to={`/products/${item.product.slug}`} style={{ textDecoration: 'none' }}>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--text)', margin: '0 0 0.25rem', fontSize: '0.95rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.product.name}
                  </h3>
                </Link>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0 0 0.75rem' }}>{item.product.category_name}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  {/* Qty controls */}
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '0.5rem', overflow: 'hidden' }}>
                    <button onClick={() => updateQty(item.product.id, item.quantity - 1)} style={{ padding: '0.35rem 0.6rem', background: 'var(--surface-3)', border: 'none', color: 'var(--text)', cursor: 'pointer' }}>
                      <Minus size={12} />
                    </button>
                    <span style={{ padding: '0.35rem 0.75rem', fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--text)', fontSize: '0.85rem' }}>{item.quantity}</span>
                    <button onClick={() => updateQty(item.product.id, item.quantity + 1)} style={{ padding: '0.35rem 0.6rem', background: 'var(--surface-3)', border: 'none', color: 'var(--text)', cursor: 'pointer' }}>
                      <Plus size={12} />
                    </button>
                  </div>
                  <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'var(--text)', fontSize: '1rem' }}>
                    ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Remove */}
              <button onClick={() => removeItem(item.product.id)} style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: '0.4rem', flexShrink: 0, transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#ef4444')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div>
          <div className="card" style={{ padding: '1.5rem', position: 'sticky', top: '80px' }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.25rem', color: 'var(--text)', marginBottom: '1.5rem' }}>Order Summary</h2>

            {items.map(item => (
              <div key={item.product.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '60%' }}>
                  {item.product.name} × {item.quantity}
                </span>
                <span style={{ color: 'var(--text)', fontSize: '0.85rem', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>
                  ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}

            <div style={{ borderTop: '1px solid var(--border)', margin: '1rem 0', paddingTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Subtotal</span>
                <span style={{ color: 'var(--text)', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>${totalPrice().toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Shipping</span>
                <span style={{ color: totalPrice() > 50 ? '#16a34a' : 'var(--text)', fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.85rem' }}>
                  {totalPrice() > 50 ? 'FREE' : '$5.00'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--text)' }}>Total</span>
                <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.25rem', color: 'var(--brand)' }}>
                  ${(totalPrice() + (totalPrice() > 50 ? 0 : 5)).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Address */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontFamily: 'Syne, sans-serif', fontWeight: 600, display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Shipping Address
              </label>
              <textarea
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="input-field"
                rows={3}
                placeholder="Enter your full address..."
                style={{ resize: 'vertical', fontSize: '0.85rem' }}
              />
            </div>

            {error && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginBottom: '0.75rem' }}>{error}</p>}

            <button
              onClick={handleCheckout}
              disabled={placing}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', opacity: placing ? 0.7 : 1 }}
            >
              <ShoppingBag size={18} />
              {placing ? 'Placing Order...' : isAuthenticated ? 'Place Order' : 'Login to Checkout'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
