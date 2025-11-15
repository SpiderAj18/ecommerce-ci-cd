'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import axios from 'axios'

interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
}

export default function ProductDetail() {
  const params = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [cart, setCart] = useState<{ [key: number]: number }>({})

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

  useEffect(() => {
    if (params.id) {
      fetchProduct(Number(params.id))
      loadCart()
    }
  }, [params.id])

  const fetchProduct = async (id: number) => {
    try {
      const response = await axios.get(`${API_URL}/api/products/${id}`)
      setProduct(response.data)
      setLoading(false)
    } catch (err) {
      setError('Product not found')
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
        <div className="loading">Loading product...</div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="container">
        <div className="error">{error || 'Product not found'}</div>
        <Link href="/" style={{ display: 'block', marginTop: '1rem' }}>
          ← Back to Products
        </Link>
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
        <Link href="/" style={{ display: 'inline-block', marginBottom: '1rem' }}>
          ← Back to Products
        </Link>
        <div className="product-detail">
          <img
            src={product.image || '/placeholder.png'}
            alt={product.name}
            className="product-detail-image"
          />
          <div className="product-detail-info">
            <h1>{product.name}</h1>
            <p className="product-detail-price">${product.price.toFixed(2)}</p>
            <p style={{ marginBottom: '2rem', lineHeight: '1.6' }}>
              {product.description}
            </p>
            <button
              className="add-to-cart-btn"
              onClick={() => addToCart(product.id)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

