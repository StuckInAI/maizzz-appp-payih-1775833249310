import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Maiz - Discover Restaurants, Order Food, Reserve Tables',
  description: 'Find the best restaurants near you, order food online, and reserve tables with Maiz.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
