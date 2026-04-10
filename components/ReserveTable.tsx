'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './ReserveTable.module.css';

const timeSlots = [
  '6:00 PM', '6:45 PM', '7:00 PM', '7:45 PM', '8:00 PM',
  '8:00 PM', '8:30 PM', '9:00 PM', '10:00 PM', '10:30 PM',
];

export default function ReserveTable({ restaurantId }: { restaurantId: string }) {
  const [selectedSlot, setSelectedSlot] = useState('6:00 PM');
  const [guests, setGuests] = useState('');
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span> &gt; </span>
          <Link href={`/restaurant/${restaurantId}`}>Fuòco</Link>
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
          {['Menu', 'Reserve Table', 'About Restaurant'].map((tab) => (
            <button
              key={tab}
              className={`${styles.tabBtn} ${tab === 'Reserve Table' ? styles.activeTab : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className={styles.mainLayout}>
          {/* Reservation Details */}
          <div className={styles.reservationBox}>
            <h2 className={styles.sectionTitle}>Reservation Details</h2>
            <div className={styles.filtersRow}>
              <div className={styles.filterSelect}>
                <span>👥</span>
                <select value={guests} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setGuests(e.target.value)} className={styles.select}>
                  <option value="">Guests</option>
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4+ Guests</option>
                </select>
              </div>
              <div className={styles.filterSelect}>
                <span>🕐</span>
                <select value={time} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setTime(e.target.value)} className={styles.select}>
                  <option value="">Time (All Day)</option>
                  <option value="lunch">Lunch</option>
                  <option value="dinner">Dinner</option>
                </select>
              </div>
              <div className={styles.filterSelect}>
                <span>📅</span>
                <input
                  type="date"
                  value={date}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDate(e.target.value)}
                  className={styles.select}
                  placeholder="Date"
                />
              </div>
            </div>

            <h3 className={styles.slotTitle}>Select Slot</h3>
            <div className={styles.slotsGrid}>
              {timeSlots.map((slot, idx) => (
                <button
                  key={idx}
                  className={`${styles.slotBtn} ${selectedSlot === slot && idx === 0 ? styles.activeSlot : ''}`}
                  onClick={() => setSelectedSlot(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>

            <button className={styles.proceedBtn}>Proceed</button>
          </div>

          {/* Info Sidebar */}
          <div className={styles.infoSidebar}>
            <h3 className={styles.infoTitle}>What to know before you go</h3>
            <h4 className={styles.infoSubtitle}>Restaurant&apos;s terms and conditions</h4>
            <p className={styles.infoText}>
              All reservations are subject to our cancellation policy which you can find below. Parties of 2-5 guests: 24hr cancellation applies. In case of late cancellation or no-show we will charge a fee of Rs. 100 per person to the card on file. Groups of 8+ guests: 48hr cancellation policy applies to these reservations. In case of late cancellation or no-show we will charge a fee of Rs. 100 per person to the card on file.
            </p>
            <h4 className={styles.infoSubtitle} style={{ marginTop: 16 }}>Important dining information</h4>
            <p className={styles.infoText}>
              We have a 15 minute grace period. Please call us if you are running later than 15 minutes after your booked time. We may contact you about this booking, so please ensure your email and phone number are up-to-date.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
