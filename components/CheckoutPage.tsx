'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './CheckoutPage.module.css';
import { CartItem } from '@/types';

const cartItems: CartItem[] = [
  { id: 'c1', name: 'Crunch Bites', quantity: 1, price: 2100, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=80&q=80' },
  { id: 'c2', name: 'Crunch Bites', quantity: 1, price: 2100, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=80&q=80' },
];

const tipOptions = [50, 100, 150, 200];

export default function CheckoutPage() {
  const [orderMode] = useState<'Delivery' | 'Dine In'>('Delivery');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [saveInfo, setSaveInfo] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'mastercard' | 'cash'>('mastercard');
  const [selectedTip, setSelectedTip] = useState(50);
  const [cardNo, setCardNo] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [saveCard, setSaveCard] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(cartItems);

  function changeQty(id: string, delta: number) {
    setCart(cart.map((c) => c.id === id ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c).filter((c) => c.quantity > 0));
  }

  const subtotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
  const serviceFee = 50;
  const vat = 50;
  const total = subtotal + serviceFee + vat + selectedTip;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span> &gt; </span>
          <Link href="/restaurant/1">Fuòco</Link>
          <span> &gt; </span>
          <span>Checkout</span>
        </div>

        <div className={styles.modeBadge}>{orderMode}</div>

        <div className={styles.mainLayout}>
          {/* Left: Form */}
          <div className={styles.formSection}>
            {/* Estimated time */}
            <div className={styles.estimatedBox}>
              <span className={styles.deliveryIcon}>{orderMode === 'Delivery' ? '🛵' : '🍽️'}</span>
              <div>
                <p className={styles.estLabel}>Estimated Serving time</p>
                <p className={styles.estTime}>45 mins</p>
              </div>
            </div>

            {/* Personal Details */}
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>Personal Details</h3>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Enter Number</label>
                  <input
                    type="text"
                    placeholder="+92 313 6589 569"
                    value={phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                    className={styles.input}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Email</label>
                <input
                  type="email"
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  className={styles.inputHalf}
                />
              </div>
              <div className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  id="saveInfo"
                  checked={saveInfo}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSaveInfo(e.target.checked)}
                />
                <label htmlFor="saveInfo" className={styles.checkLabel}>
                  Save my information for next time. or <a href="#" className={styles.signIn}>Sign in</a>
                </label>
              </div>

              {/* Payment Method */}
              <h3 className={styles.formTitle} style={{ marginTop: 24 }}>Select A Payment Method</h3>
              <div className={styles.paymentOptions}>
                <label className={styles.paymentOption}>
                  <input
                    type="radio"
                    name="payment"
                    value="mastercard"
                    checked={paymentMethod === 'mastercard'}
                    onChange={() => setPaymentMethod('mastercard')}
                  />
                  <span className={styles.payLabel}>Mastercard</span>
                  <span className={styles.cardNum}>1234 **** **** **12</span>
                  <span className={styles.mastercardIcon}>💳</span>
                </label>
                <label className={styles.paymentOption}>
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={() => setPaymentMethod('cash')}
                  />
                  <span className={styles.payLabel}>Pay In Cash</span>
                </label>
              </div>

              {/* Add Card */}
              <h3 className={styles.formTitle} style={{ marginTop: 24 }}>Add Credit/Debit Card</h3>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Card No</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={cardNo}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCardNo(e.target.value)}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Expiry Date</label>
                  <input
                    type="text"
                    placeholder="+92 313 6589 569"
                    value={expiry}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExpiry(e.target.value)}
                    className={styles.input}
                  />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>CVC</label>
                  <input
                    type="text"
                    placeholder="256"
                    value={cvc}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCvc(e.target.value)}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Card Holder Name</label>
                  <input
                    type="text"
                    placeholder="Abdul Salam"
                    value={cardHolder}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCardHolder(e.target.value)}
                    className={styles.input}
                  />
                </div>
              </div>
              <div className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  id="saveCard"
                  checked={saveCard}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSaveCard(e.target.checked)}
                />
                <label htmlFor="saveCard" className={styles.checkLabel}>Save this card for faster checkout next time.</label>
              </div>

              <button className={styles.proceedBtn}>Proceed</button>
            </div>
          </div>

          {/* Right: Cart Summary */}
          <div className={styles.cartSidebar}>
            <h3 className={styles.cartTitle}>Your Items</h3>
            {cart.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <img src={item.image} alt={item.name} className={styles.cartItemImg} />
                <div className={styles.cartItemInfo}>
                  <p className={styles.cartItemName}>{item.name}</p>
                  <p className={styles.cartItemQty}>Quantity: {item.quantity}</p>
                  <p className={styles.cartItemPrice}>Rs. {(item.price * item.quantity).toLocaleString()}</p>
                </div>
                <div className={styles.qtyControl}>
                  <button onClick={() => changeQty(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => changeQty(item.id, 1)}>+</button>
                </div>
              </div>
            ))}

            <div className={styles.tipSection}>
              <p className={styles.tipLabel}>Would You Like to Add a Tip?</p>
              <div className={styles.tipOptions}>
                {tipOptions.map((tip) => (
                  <button
                    key={tip}
                    className={`${styles.tipBtn} ${selectedTip === tip ? styles.activeTip : ''}`}
                    onClick={() => setSelectedTip(tip)}
                  >
                    PKR {tip}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.summarySection}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span><span className={styles.summaryAmt}>PKR {subtotal.toLocaleString()}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Service Fee</span><span className={styles.summaryAmt}>PKR {serviceFee}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>VAT</span><span className={styles.summaryAmt}>PKR {vat}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Total</span><span className={styles.totalAmt}>PKR {total.toLocaleString()}</span>
              </div>
            </div>

            <button className={styles.checkoutBtn}>Proceed To Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}
