'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/lib/store/store';
import { ShoppingCart, Heart } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const wishlist = useSelector((state: RootState) => state.cart.wishlist);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Agar hali clientda yuklanmagan bosa raqamlani korsatmasakan bu ___
  if (!mounted) {
    return (
      <header className="sticky top-0 bg-white z-50 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-3xl font-bold">SHOP.CO</Link>
          <nav className="hidden md:flex gap-8 font-medium">
            <Link href="/shop">Shop</Link>
            <Link href="/on-sale">On Sale</Link>
            <Link href="/new-arrivals">New Arrivals</Link>
            <Link href="/brands">Brands</Link>
          </nav>
          <div className="flex items-center gap-6">
            <Link href="/cart"><ShoppingCart className="w-6 h-6" /></Link>
            <Link href="/wishlist"><Heart className="w-6 h-6" /></Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 bg-white z-50 border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-3xl font-bold">SHOP.CO</Link>

        <nav className="hidden md:flex gap-8 font-medium">
          <Link href="/shop">Shop</Link>
          <Link href="/all">All</Link>
          <Link href="/new-arrivals">New Arrivals</Link>
          <Link href="/brands">Brands</Link>
        </nav>

        <div className="flex items-center gap-6">
          {/* Savati */}
          <Link href="/cart" className="relative">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Like */}
          <Link href="/wishlist" className="relative">
            <Heart className={`w-6 h-6 ${wishlist.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}