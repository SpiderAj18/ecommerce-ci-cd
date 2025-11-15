'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import axios from 'axios'

interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [cart, setCart] = useState<{ [key: number]: number }>({})

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

  useEffect(() => {
    fetchProducts()
    loadCart()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/products`)
      setProducts(response.data)
      setLoading(false)
    } catch (err) {
      setError('Failed to fetch products')
      setLoading(false)
    }
  }

  const loadCart = () => {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('cart')
      if (savedCart) {
        setCart(JSON.parse(savedCart))
      }
    }
  }

  const addToCart = (productId: number) => {
    const newCart = { ...cart }
    newCart[productId] = (newCart[productId] || 0) + 1
    setCart(newCart)
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(newCart))
    }
  }

  const getCartItemCount = () => {
    return Object.values(cart).reduce((sum, count) => sum + count, 0)
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading products...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">{error}</div>
      </div>
    )
  }

  return (
    <div className="container">
      <header className="header">
        <div className="header-content">
          <Link href="/" className="logo">
            🛍️ Ecommerce Store
          </Link>
          <Link href="/cart">
            <button className="cart-button">
              Cart
              {getCartItemCount() > 0 && (
                <span className="cart-badge">{getCartItemCount()}</span>
              )}
            </button>
          </Link>
        </div>
      </header>

      <main>
        <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>Products</h1>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <Link href={`/product/${product.id}`}>
                <img
                  src={product.image || '/placeholder.png'}
                  alt={product.name}
                  className="product-image"
                />
                <h2 className="product-title">{product.name}</h2>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <p className="product-description">{product.description}</p>
              </Link>
              <button
                className="add-to-cart-btn"
                onClick={() => addToCart(product.id)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

