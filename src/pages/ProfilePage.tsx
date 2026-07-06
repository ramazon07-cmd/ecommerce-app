import { useEffect, useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { Package, User, LogOut } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { api, type Order } from '../lib/api'

const STATUS_COLORS: Record<string, string> = {
  pending: '#f59e0b',
  processing: '#3b82f6',
  shipped: '#8b5cf6',
  delivered: '#16a34a',
  cancelled: '#ef4444',
}

export default function ProfilePage() {
  const { isAuthenticated, user, logout } = useAuthStore()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<'orders' | 'profile'>('orders')

  useEffect(() => {
    if (!isAuthenticated) return
    api.getOrders().then((data: any) => {
      setOrders(data.results || [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [isAuthenticated])

  if (!isAuthenticated) return <Navigate to="/login" />

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: 'var(--text)', margin: 0 }}>My Account</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0.25rem 0 0' }}>{user?.email}</p>
        </div>
        <button onClick={logout} className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '0' }}>
        {(['orders', 'profile'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '0.6rem 1.25rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: '0.9rem',
            color: tab === t ? 'var(--brand)' : 'var(--text-muted)',
            borderBottom: tab === t ? '2px solid var(--brand)' : '2px solid transparent',
            marginBottom: '-1px',
            transition: 'color 0.2s',
            textTransform: 'capitalize',
          }}>
            {t === 'orders' ? <><Package size={14} style={{ display: 'inline', marginRight: '0.4rem' }} />Orders</> : <><User size={14} style={{ display: 'inline', marginRight: '0.4rem' }} />Profile</>}
          </button>
        ))}
      </div>

      {/* Orders */}
      {tab === 'orders' && (
        loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: '100px', borderRadius: '1rem' }} />)}
          </div>
        ) : orders.length === 0 ? (
          <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--text)', marginBottom: '0.5rem' }}>No orders yet</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Start shopping to see your orders here</p>
            <Link to="/products" className="btn-primary">Shop Now</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {orders.map(order => (
              <div key={order.id} className="card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--text)', fontSize: '0.95rem' }}>Order #{order.id}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginLeft: '0.75rem' }}>
                      {new Date(order.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <span style={{ background: `${STATUS_COLORS[order.status]}20`, color: STATUS_COLORS[order.status], borderRadius: '6px', padding: '0.2rem 0.6rem', fontSize: '0.75rem', fontFamily: 'Syne, sans-serif', fontWeight: 700, textTransform: 'capitalize' }}>
                      {order.status}
                    </span>
                    <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'var(--brand)', fontSize: '1rem' }}>
                      ${parseFloat(order.total_price).toFixed(2)}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {order.items.map(item => (
                    <span key={item.id} style={{ background: 'var(--surface-3)', color: 'var(--text-muted)', borderRadius: '6px', padding: '0.2rem 0.6rem', fontSize: '0.78rem' }}>
                      {item.product_name} × {item.quantity}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* Profile */}
      {tab === 'profile' && (
        <div className="card" style={{ padding: '2rem' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Username', value: user?.username },
              { label: 'Email', value: user?.email },
              { label: 'Phone', value: user?.phone || '—' },
            ].map(f => (
              <div key={f.label}>
                <label style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontFamily: 'Syne, sans-serif', fontWeight: 600, display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{f.label}</label>
                <p style={{ color: 'var(--text)', fontFamily: 'Syne, sans-serif', fontWeight: 600, margin: 0 }}>{f.value}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
