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

interface CartItem {
  product: Product
  quantity: number
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState<{ [key: number]: number }>({})

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

  useEffect(() => {
    loadCart()
  }, [])

  useEffect(() => {
    if (Object.keys(cart).length > 0) {
      fetchCartProducts()
    } else {
      setLoading(false)
    }
  }, [cart])

  const loadCart = () => {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('cart')
      if (savedCart) {
        setCart(JSON.parse(savedCart))
      } else {
        setLoading(false)
      }
    }
  }

  const fetchCartProducts = async () => {
    try {
      const productIds = Object.keys(cart).map(Number)
      const productPromises = productIds.map((id) =>
        axios.get(`${API_URL}/api/products/${id}`)
      )
      const responses = await Promise.all(productPromises)
      const items: CartItem[] = responses.map((response) => ({
        product: response.data,
        quantity: cart[response.data.id],
      }))
      setCartItems(items)
      setLoading(false)
    } catch (err) {
      setLoading(false)
    }
  }

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
      return
    }
    const newCart = { ...cart }
    newCart[productId] = newQuantity
    setCart(newCart)
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(newCart))
    }
    // Update cart items
    setCartItems((items) =>
      items.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  const removeFromCart = (productId: number) => {
    const newCart = { ...cart }
    delete newCart[productId]
    setCart(newCart)
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(newCart))
    }
    setCartItems((items) =>
      items.filter((item) => item.product.id !== productId)
    )
  }

  const getTotal = () => {
    return cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
  }

  const getCartItemCount = () => {
    return Object.values(cart).reduce((sum, count) => sum + count, 0)
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading cart...</div>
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

      <main className="cart-page">
        <h1 style={{ marginBottom: '2rem' }}>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <Link href="/" style={{ display: 'inline-block', marginTop: '1rem' }}>
              <button className="add-to-cart-btn">Continue Shopping</button>
            </Link>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.product.id} className="cart-item">
                <img
                  src={item.product.image || '/placeholder.png'}
                  alt={item.product.name}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <Link href={`/product/${item.product.id}`}>
                    <h3 className="cart-item-title">{item.product.name}</h3>
                  </Link>
                  <p className="cart-item-price">
                    ${item.product.price.toFixed(2)}
                  </p>
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.product.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="cart-total">
              <h2>Order Summary</h2>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Total:</span>
                <span className="total-amount">${getTotal().toFixed(2)}</span>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

