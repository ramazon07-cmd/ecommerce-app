import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { api, type Product, type Category } from '../lib/api'
import ProductCard from '../components/ProductCard'

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [showFilters, setShowFilters] = useState(false)

  const search = searchParams.get('search') || ''
  const category = searchParams.get('category') || ''
  const featured = searchParams.get('featured') || ''
  const ordering = searchParams.get('ordering') || '-created_at'
  const minPrice = searchParams.get('min_price') || ''
  const maxPrice = searchParams.get('max_price') || ''

  useEffect(() => {
    setLoading(true)
    const params: Record<string, string> = { ordering }
    if (search) params.search = search
    if (category) params.category = category
    if (featured) params.featured = featured
    if (minPrice) params.min_price = minPrice
    if (maxPrice) params.max_price = maxPrice

    api.getProducts(params).then((data: any) => {
      setProducts(data.results || [])
      setTotal(data.count || 0)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [search, category, featured, ordering, minPrice, maxPrice])

  useEffect(() => {
    api.getCategories().then((data: any) => setCategories(data.results || []))
  }, [])

  const setParam = (key: string, value: string) => {
    const p = new URLSearchParams(searchParams)
    if (value) p.set(key, value); else p.delete(key)
    setSearchParams(p)
  }

  const clearFilters = () => setSearchParams({})

  const hasFilters = search || category || featured || minPrice || maxPrice

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: 'var(--text)', margin: 0 }}>
            {search ? `Results for "${search}"` : category ? `${categories.find(c => c.slug === category)?.name || category}` : featured ? 'Featured Products' : 'All Products'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>{total} products found</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {hasFilters && (
            <button onClick={clearFilters} className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', color: 'var(--brand)', borderColor: 'var(--brand)' }}>
              <X size={14} /> Clear Filters
            </button>
          )}
          <select
            value={ordering}
            onChange={e => setParam('ordering', e.target.value)}
            className="input-field"
            style={{ width: 'auto', padding: '0.5rem 0.8rem', fontSize: '0.85rem' }}
          >
            <option value="-created_at">Newest</option>
            <option value="price">Price: Low → High</option>
            <option value="-price">Price: High → Low</option>
            <option value="-rating">Top Rated</option>
          </select>
          <button onClick={() => setShowFilters(!showFilters)} className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'Syne, sans-serif', fontWeight: 600, display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Category</label>
              <select value={category} onChange={e => setParam('category', e.target.value)} className="input-field" style={{ fontSize: '0.85rem' }}>
                <option value="">All Categories</option>
                {categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'Syne, sans-serif', fontWeight: 600, display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Min Price ($)</label>
              <input type="number" value={minPrice} onChange={e => setParam('min_price', e.target.value)} className="input-field" placeholder="0" style={{ fontSize: '0.85rem' }} />
            </div>
            <div>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'Syne, sans-serif', fontWeight: 600, display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Max Price ($)</label>
              <input type="number" value={maxPrice} onChange={e => setParam('max_price', e.target.value)} className="input-field" placeholder="9999" style={{ fontSize: '0.85rem' }} />
            </div>
          </div>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', color: 'var(--text)', fontSize: '0.85rem' }}>
              <input type="checkbox" checked={featured === 'true'} onChange={e => setParam('featured', e.target.checked ? 'true' : '')} style={{ accentColor: 'var(--brand)' }} />
              Featured only
            </label>
          </div>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {[...Array(8)].map((_, i) => (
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
      ) : products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--text)', marginBottom: '0.5rem' }}>No products found</h3>
          <p style={{ color: 'var(--text-muted)' }}>Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </div>
  )
}
