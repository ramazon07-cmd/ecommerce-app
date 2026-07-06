import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, Star, ArrowLeft, Package, Minus, Plus } from 'lucide-react'
import { api, type Product, type Review } from '../lib/api'
import { useCartStore } from '../store/cartStore'

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((s) => s.addItem)

  useEffect(() => {
    if (!slug) return
    setLoading(true)
    Promise.all([api.getProduct(slug), api.getProductReviews(slug)])
      .then(([prod, revs]) => {
        setProduct(prod as Product)
        setReviews(revs as Review[])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [slug])

  const handleAdd = () => {
    if (!product) return
    addItem(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="skeleton" style={{ aspectRatio: '1', borderRadius: '1rem' }} />
        <div>
          <div className="skeleton" style={{ height: '14px', width: '30%', marginBottom: '1rem' }} />
          <div className="skeleton" style={{ height: '36px', width: '80%', marginBottom: '1rem' }} />
          <div className="skeleton" style={{ height: '60px', width: '100%', marginBottom: '1rem' }} />
          <div className="skeleton" style={{ height: '48px', width: '50%' }} />
        </div>
      </div>
    </div>
  )

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
      <p style={{ color: 'var(--text-muted)' }}>Product not found</p>
      <Link to="/products" className="btn-primary" style={{ marginTop: '1rem' }}>Back to Shop</Link>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '2rem', fontSize: '0.9rem', fontFamily: 'Syne, sans-serif', transition: 'color 0.2s' }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
        <ArrowLeft size={16} /> Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
        {/* Image */}
        <div style={{ borderRadius: '1rem', overflow: 'hidden', border: '1px solid var(--border)', background: 'var(--surface-2)', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {product.image ? (
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ fontSize: '6rem' }}>🛍️</div>
          )}
        </div>

        {/* Details */}
        <div className="fade-up">
          <p style={{ color: 'var(--brand)', fontSize: '0.8rem', fontFamily: 'Syne, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 0.75rem' }}>
            {product.category_name}
          </p>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--text)', margin: '0 0 1rem', lineHeight: 1.1 }}>
            {product.name}
          </h1>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '3px' }}>
              {[1,2,3,4,5].map(s => (
                <Star key={s} size={18} fill={s <= Math.round(parseFloat(product.rating)) ? '#f59e0b' : 'transparent'} color={s <= Math.round(parseFloat(product.rating)) ? '#f59e0b' : 'var(--border)'} />
              ))}
            </div>
            <span style={{ color: 'var(--text)', fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>{product.rating}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>({product.reviews_count} reviews)</span>
          </div>

          {/* Price */}
          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: 'var(--text)' }}>
              ${parseFloat(product.price).toFixed(2)}
            </span>
            {product.original_price && (
              <>
                <span style={{ color: 'var(--text-muted)', fontSize: '1.1rem', textDecoration: 'line-through', marginLeft: '0.75rem' }}>
                  ${parseFloat(product.original_price).toFixed(2)}
                </span>
                <span style={{ marginLeft: '0.75rem', background: 'var(--brand)', color: 'white', borderRadius: '6px', padding: '0.2rem 0.5rem', fontSize: '0.75rem', fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
                  SAVE {product.discount_percent}%
                </span>
              </>
            )}
          </div>

          <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '2rem' }}>{product.description}</p>

          {/* Stock */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Package size={16} color={product.stock > 0 ? '#16a34a' : '#ef4444'} />
            <span style={{ color: product.stock > 0 ? '#16a34a' : '#ef4444', fontSize: '0.85rem', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          {/* Quantity + Add */}
          {product.stock > 0 && (
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '0.5rem', overflow: 'hidden' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ padding: '0.6rem 0.9rem', background: 'var(--surface-3)', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '1rem' }}>
                  <Minus size={14} />
                </button>
                <span style={{ padding: '0.6rem 1.25rem', fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--text)', minWidth: '40px', textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} style={{ padding: '0.6rem 0.9rem', background: 'var(--surface-3)', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '1rem' }}>
                  <Plus size={14} />
                </button>
              </div>
              <button onClick={handleAdd} className="btn-primary" style={{ flex: 1, justifyContent: 'center', background: added ? '#16a34a' : 'var(--brand)' }}>
                <ShoppingCart size={18} />
                {added ? 'Added to Cart!' : 'Add to Cart'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      <div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.5rem', color: 'var(--text)', marginBottom: '1.5rem' }}>
          Customer Reviews ({reviews.length})
        </h2>
        {reviews.length === 0 ? (
          <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)' }}>No reviews yet. Be the first to review this product!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {reviews.map((r) => (
              <div key={r.id} className="card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--text)', margin: '0 0 0.25rem' }}>{r.user_name}</p>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={13} fill={s <= r.rating ? '#f59e0b' : 'transparent'} color={s <= r.rating ? '#f59e0b' : 'var(--border)'} />
                      ))}
                    </div>
                  </div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                    {new Date(r.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
