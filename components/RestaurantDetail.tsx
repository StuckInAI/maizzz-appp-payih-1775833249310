'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './RestaurantDetail.module.css';
import { MenuItem, CartItem } from '@/types';

const menuCategories = ['Pizza', 'Cold Appetizers', 'Beverages', 'Menu'];

const menuItems: MenuItem[] = [
  { id: '1', name: 'Caprice', description: 'tomato sauce, cheese, ham, mushrooms, oregano', price: 1500, originalPrice: 2000, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=120&q=80', category: 'Pizza' },
  { id: '2', name: "Children's Pizza - Large", description: 'tomato sauce, cheese, ham, olives', price: 2100, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&q=80', category: 'Pizza' },
  { id: '3', name: 'Cheese Pizza', description: 'tomato sauce, cheese, ham, mushrooms, oregano', price: 2300, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=120&q=80', category: 'Pizza' },
  { id: '4', name: 'Double Cheese', description: 'tomato sauce, cheese, ham, olives', price: 1350, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=120&q=80', category: 'Pizza' },
  { id: '5', name: 'Caprice', description: 'tomato sauce, cheese, ham, mushrooms, oregano', price: 1500, originalPrice: 2000, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=120&q=80', category: 'Cold Appetizers' },
  { id: '6', name: "Children's Pizza - Large", description: 'tomato sauce, cheese, ham, olives', price: 2100, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&q=80', category: 'Cold Appetizers' },
  { id: '7', name: 'Cheese Pizza', description: 'tomato sauce, cheese, ham, mushrooms, oregano', price: 2300, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=120&q=80', category: 'Cold Appetizers' },
  { id: '8', name: 'Double Cheese', description: 'tomato sauce, cheese, ham, olives', price: 1350, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=120&q=80', category: 'Cold Appetizers' },
];

const initialCart: CartItem[] = [
  { id: 'c1', name: 'Crunch Bites', quantity: 1, price: 2100, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=80&q=80' },
];

export default function RestaurantDetail({ restaurantId }: { restaurantId: string }) {
  const [activeTab, setActiveTab] = useState('Menu');
  const [activeCategory, setActiveCategory] = useState('Pizza');
  const [orderMode, setOrderMode] = useState<'Delivery' | 'Dine In' | 'PickUp'>('Delivery');
  const [cart, setCart] = useState<CartItem[]>(initialCart);
  const [itemQuantities, setItemQuantities] = useState<Record<string, number>>({});

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  function addItem(item: MenuItem) {
    const existing = cart.find((c) => c.id === item.id);
    if (existing) {
      setCart(cart.map((c) => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { id: item.id, name: item.name, quantity: 1, price: item.price, image: item.image }]);
    }
    setItemQuantities((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
  }

  function changeCartQty(id: string, delta: number) {
    setCart(cart.map((c) => c.id === id ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c).filter((c) => c.quantity > 0));
  }

  const subtotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
  const serviceFee = 10;
  const vat = 100;
  const total = subtotal + serviceFee + vat;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span> &gt; </span>
          <span>Fuòco</span>
        </div>

        {/* Restaurant Header */}
        <div className={styles.restaurantHeader}>
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=200&q=80" alt="Restaurant" className={styles.restaurantImg} />
          <div className={styles.restaurantInfo}>
            <div className={styles.ratingRow}>
              <span className={styles.stars}>★★★★★</span>
              <span className={styles.ratingText}>Awesome (4.7)</span>
            </div>
            <h1 className={styles.restaurantName}>Fuòco</h1>
            <p className={styles.restaurantCuisine}>European & Italian Cuisine</p>
            <div className={styles.locationRow}>
              <span>📍 Islamabad</span>
              <button className={styles.shareBtn}>⬆ Share</button>
              <button className={styles.saveBtn}>♥ Save</button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className={styles.tabNav}>
          {['Menu', 'Reserve Table', 'Restaurant Info'].map((tab) => (
            <button
              key={tab}
              className={`${styles.tabBtn} ${activeTab === tab ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className={styles.mainLayout}>
          <div className={styles.menuSection}>
            {/* Category Tabs */}
            <div className={styles.categoryTabs}>
              {menuCategories.map((cat) => (
                <button
                  key={cat}
                  className={`${styles.catTab} ${activeCategory === cat ? styles.activeCatTab : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Menu Items */}
            {['Pizza', 'Cold Appetizers'].map((category) => (
              <div key={category} className={styles.categorySection}>
                <h2 className={styles.categoryTitle}>{category}</h2>
                <div className={styles.menuGrid}>
                  {menuItems.filter((item) => item.category === category).map((item) => {
                    const qty = itemQuantities[item.id] || 0;
                    return (
                      <div key={item.id} className={styles.menuItem}>
                        <img src={item.image} alt={item.name} className={styles.menuItemImg} />
                        <div className={styles.menuItemInfo}>
                          <h3 className={styles.menuItemName}>{item.name}</h3>
                          <p className={styles.menuItemDesc}>{item.description}</p>
                          <div className={styles.priceRow}>
                            <span className={styles.price}>Rs. {item.price.toLocaleString()}</span>
                            {item.originalPrice && (
                              <span className={styles.originalPrice}>Rs. {item.originalPrice.toLocaleString()}</span>
                            )}
                          </div>
                        </div>
                        <div className={styles.addBtn}>
                          {qty === 0 ? (
                            <button className={styles.plusBtn} onClick={() => addItem(item)}>+</button>
                          ) : (
                            <div className={styles.qtyControl}>
                              <button onClick={() => {
                                setItemQuantities((prev) => ({ ...prev, [item.id]: Math.max(0, (prev[item.id] || 0) - 1) }));
                                changeCartQty(item.id, -1);
                              }}>-</button>
                              <span>{qty}</span>
                              <button onClick={() => addItem(item)}>+</button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Cart Sidebar */}
          <div className={styles.cartSidebar}>
            <div className={styles.orderModeTabs}>
              {(['Delivery', 'Dine In', 'PickUp'] as const).map((mode) => (
                <button
                  key={mode}
                  className={`${styles.modeBtn} ${orderMode === mode ? styles.activeModeBtn : ''}`}
                  onClick={() => setOrderMode(mode)}
                >
                  {mode}
                </button>
              ))}
            </div>

            <h3 className={styles.cartTitle}>Your Items</h3>
            {cart.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <img src={item.image} alt={item.name} className={styles.cartItemImg} />
                <div className={styles.cartItemInfo}>
                  <p className={styles.cartItemName}>{item.name}</p>
                  <p className={styles.cartItemQty}>Quantity: {item.quantity}</p>
                  <p className={styles.cartItemPrice}>Rs. {(item.price * item.quantity).toLocaleString()}</p>
                </div>
                <div className={styles.cartQtyControl}>
                  <button onClick={() => changeCartQty(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => changeCartQty(item.id, 1)}>+</button>
                </div>
              </div>
            ))}

            <div className={styles.cartSummary}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span><span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Service Fee</span><span>Rs. {serviceFee}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>VAT</span><span>Rs. {vat}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Total</span><span className={styles.totalAmount}>Rs. {total.toLocaleString()}</span>
              </div>
            </div>

            <Link href="/checkout" className={styles.checkoutBtn}>Confirm Payment &amp; Address</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
