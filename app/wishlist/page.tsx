'use client';

import { products } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import { useSelector } from 'react-redux';
import { RootState } from '@/lib/store/store';
import Link from 'next/link';

export default function WishlistPage() {
  const wishlist = useSelector((state: RootState) => state.cart.wishlist);
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="text-center">
          <h1 className="text-6xl font-black mb-6">Do you have any favorite products?</h1>
          <p className="text-xl text-gray-600 mb-8">
          Save your favorite products by clicking the heart.
          </p>
          <Link href="/shop">
            <button className="px-12 py-5 bg-white text-black border-2 rounded-full text-lg font-medium hover:bg-gray-500 transition">
            Return to the store
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-black text-center mb-16">
        FAVORITE PRODUCTS 
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {wishlistProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}