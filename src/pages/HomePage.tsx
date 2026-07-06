import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Shield, Truck, RefreshCw } from 'lucide-react'
import { api, type Product, type Category } from '../lib/api'
import ProductCard from '../components/ProductCard'

export default function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.getProducts({ featured: 'true', page_size: '6' }),
      api.getCategories(),
    ]).then(([prods, cats]) => {
      setFeatured((prods as any).results || [])
      setCategories((cats as any).results || [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
    { icon: Shield, title: 'Secure Payment', desc: '100% protected' },
    { icon: RefreshCw, title: 'Easy Returns', desc: '30-day policy' },
    { icon: Zap, title: 'Fast Delivery', desc: '2-3 business days' },
  ]

  const categoryEmojis: Record<string, string> = {
    'electronics': '⚡',
    'clothing': '👔',
    'home-garden': '🏠',
    'sports': '🏃',
    'books': '📚',
  }

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, var(--surface) 0%, var(--surface-2) 100%)', borderBottom: '1px solid var(--border)', padding: '5rem 1rem', position: 'relative', overflow: 'hidden' }}>
        {/* Background decoration */}
        <div style={{ position: 'absolute', top: '-200px', right: '-200px', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(255,77,0,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-100px', left: '-100px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div className="max-w-7xl mx-auto" style={{ position: 'relative' }}>
          <div className="fade-up" style={{ maxWidth: '680px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,77,0,0.1)', border: '1px solid rgba(255,77,0,0.3)', borderRadius: '999px', padding: '0.3rem 1rem', marginBottom: '1.5rem' }}>
              <Zap size={14} color="var(--brand)" fill="var(--brand)" />
              <span style={{ color: 'var(--brand)', fontSize: '0.8rem', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>New arrivals every week</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'var(--text)', lineHeight: 1.05, margin: '0 0 1.5rem' }}>
              Shop the Future,<br />
              <span style={{ color: 'var(--brand)' }}>Delivered Today.</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.6, margin: '0 0 2rem', maxWidth: '520px' }}>
              Premium products across electronics, fashion, home goods, and more. Curated quality at unbeatable prices.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/products" className="btn-primary" style={{ fontSize: '1rem', padding: '0.85rem 2rem' }}>
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link to="/products?featured=true" className="btn-outline" style={{ fontSize: '1rem', padding: '0.85rem 2rem' }}>
                Featured Deals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ background: 'var(--surface-2)', borderBottom: '1px solid var(--border)', padding: '2rem 1rem' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f) => (
            <div key={f.title} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem' }}>
              <div style={{ width: '40px', height: '40px', background: 'rgba(255,77,0,0.1)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <f.icon size={20} color="var(--brand)" />
              </div>
              <div>
                <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)', margin: 0 }}>{f.title}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', margin: 0 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '4rem 1rem' }}>
        <div className="max-w-7xl mx-auto">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.75rem', color: 'var(--text)', margin: 0 }}>
              Browse <span style={{ color: 'var(--brand)' }}>Categories</span>
            </h2>
            <Link to="/products" style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontFamily: 'Syne, sans-serif', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--brand)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {categories.map((cat, i) => (
              <Link key={cat.id} to={`/products?category=${cat.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card fade-up" style={{ padding: '1.5rem 1rem', textAlign: 'center', cursor: 'pointer', animationDelay: `${i * 0.07}s`, animationFillMode: 'both' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{categoryEmojis[cat.slug] || '🛒'}</div>
                  <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)', margin: 0 }}>{cat.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: '2rem 1rem 5rem' }}>
        <div className="max-w-7xl mx-auto">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.75rem', color: 'var(--text)', margin: 0 }}>
              <span style={{ color: 'var(--brand)' }}>Featured</span> Products
            </h2>
            <Link to="/products?featured=true" style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontFamily: 'Syne, sans-serif', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--brand)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
              See all <ArrowRight size={14} />
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card">
                  <div className="skeleton" style={{ aspectRatio: '1' }} />
                  <div style={{ padding: '1rem' }}>
                    <div className="skeleton" style={{ height: '12px', width: '40%', marginBottom: '0.5rem' }} />
                    <div className="skeleton" style={{ height: '18px', width: '80%', marginBottom: '0.75rem' }} />
                    <div className="skeleton" style={{ height: '24px', width: '60%' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
