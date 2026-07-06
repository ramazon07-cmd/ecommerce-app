import { Link } from 'react-router-dom'
import { ShoppingCart, Star } from 'lucide-react'
import type { Product } from '../lib/api'
import { useCartStore } from '../store/cartStore'

interface Props {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: Props) {
  const addItem = useCartStore((s) => s.addItem)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
  }

  const imageUrl = product.image
    ? product.image.startsWith('http') ? product.image : product.image
    : null

  return (
    <Link to={`/products/${product.slug}`} style={{ textDecoration: 'none' }}>
      <div className="card fade-up" style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'both' }}>
        {/* Image */}
        <div style={{ position: 'relative', aspectRatio: '1', background: 'var(--surface-3)', overflow: 'hidden' }}>
          {imageUrl ? (
            <img src={imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
              🛍️
            </div>
          )}
          {product.discount_percent > 0 && (
            <span style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', background: 'var(--brand)', color: 'white', borderRadius: '6px', padding: '0.2rem 0.5rem', fontSize: '0.7rem', fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
              -{product.discount_percent}%
            </span>
          )}
          {product.is_featured && (
            <span style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', background: '#7c3aed', color: 'white', borderRadius: '6px', padding: '0.2rem 0.5rem', fontSize: '0.7rem', fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
              HOT
            </span>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: '1rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'Syne, sans-serif', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 0.4rem' }}>
            {product.category_name}
          </p>
          <h3 style={{ color: 'var(--text)', fontSize: '0.95rem', fontFamily: 'Syne, sans-serif', fontWeight: 700, margin: '0 0 0.75rem', lineHeight: 1.3 }}>
            {product.name}
          </h3>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', gap: '2px' }}>
              {[1,2,3,4,5].map(s => (
                <Star key={s} size={12} fill={s <= Math.round(parseFloat(product.rating)) ? '#f59e0b' : 'transparent'} color={s <= Math.round(parseFloat(product.rating)) ? '#f59e0b' : 'var(--border)'} />
              ))}
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>({product.reviews_count})</span>
          </div>

          {/* Price + Add */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ color: 'var(--text)', fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem' }}>
                ${parseFloat(product.price).toFixed(2)}
              </span>
              {product.original_price && (
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textDecoration: 'line-through', marginLeft: '0.5rem' }}>
                  ${parseFloat(product.original_price).toFixed(2)}
                </span>
              )}
            </div>
            <button
              onClick={handleAdd}
              disabled={product.stock === 0}
              style={{
                background: product.stock === 0 ? 'var(--surface-3)' : 'var(--brand)',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                padding: '0.5rem',
                cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => { if (product.stock > 0) (e.currentTarget as HTMLButtonElement).style.background = 'var(--brand-dark)' }}
              onMouseLeave={e => { if (product.stock > 0) (e.currentTarget as HTMLButtonElement).style.background = 'var(--brand)' }}
            >
              <ShoppingCart size={16} />
            </button>
          </div>
          {product.stock === 0 && (
            <p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.4rem', fontFamily: 'Syne, sans-serif' }}>Out of stock</p>
          )}
        </div>
      </div>
    </Link>
  )
}
