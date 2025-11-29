'use client';

import Image from 'next/image';
import { Heart, ShoppingCart, Info } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, toggleWishlist } from '@/lib/store/slices/cartSlice';
import { RootState } from '@/lib/store/store';
import { Product } from '@/data/products';
import { useState, useEffect } from 'react';
import ProductModal from './ProductModal';

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useDispatch();
  const [mounted, setMounted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const wishlist = useSelector((state: RootState) => state.cart.wishlist);
  const isLiked = mounted && wishlist.includes(product.id);

  useEffect(() => setMounted(true), []);

  const handleInfoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setModalOpen(true);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      })
    );
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product.id));
  };

  return (
    <>
      <div className="group block cursor-default">
        <div className="bg-gray-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
          <div className="relative aspect-square bg-white p-8">

            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
            />

            <div className="absolute bottom-4 right-4 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">

              <button
                onClick={handleInfoClick}
                className="p-3 bg-white rounded-full shadow-lg hover:scale-110 transition-all"
              >
                <Info className="w-5 h-5 text-gray-700" />
              </button>

              <button
                onClick={handleToggleWishlist}
                className="p-3 bg-white rounded-full shadow-lg hover:scale-110 transition-all"
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
              </button>

              <button
                onClick={handleAddToCart}
                className="p-3 bg-black text-white rounded-full shadow-lg hover:scale-110 transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-4 text-center">

            <h3 className="font-medium text-gray-900 truncate select-none">
              {product.name}
            </h3>

            <div className="flex justify-center items-center gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}>
                  ★
                </span>
              ))}
              <span className="text-xs text-gray-500 ml-1">{product.rating}/5</span>
            </div>

            <div className="flex items-center justify-center gap-2 mt-3">
              <span className="text-lg font-bold">${product.price}</span>

              {product.oldPrice && (
                <>
                  <span className="text-sm text-gray-400 line-through">${product.oldPrice}</span>
                  <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full">
                    -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <ProductModal product={product} isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
