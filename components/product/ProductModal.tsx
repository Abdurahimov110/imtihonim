'use client';

import { X, Minus, Plus } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { Product } from '@/data/products';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(product.image);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 bg-white/80 hover:bg-white rounded-full p-2 transition"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex flex-col lg:flex-row">
          <div className="flex flex-row lg:flex-col gap-4 p-8 bg-gray-50">
            {[product.image, ...Array(3).fill(product.image)].map((img, i) => (
              <div
                key={i}
                onClick={() => setMainImage(img)}
                className="cursor-pointer rounded-lg overflow-hidden border-2 border-transparent hover:border-black transition"
              >
                <Image src={img} alt="thumb" width={80} height={100} className="object-cover" />
              </div>
            ))}
          </div>

          <div className="p-8 lg:p-12 flex-1">
            <Image
              src={mainImage}
              alt={product.name}
              width={400}
              height={500}
              className="object-contain mx-auto"
            />
          </div>

          <div className="p-8 lg:p-12 flex-1">
            <h1 className="text-3xl font-bold mb-4">{product.name.toUpperCase()}</h1>

            <div className="flex items-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}>
                  ★
                </span>
              ))}
              <span className="text-sm text-gray-600">{product.rating}/5</span>
            </div>

            <div className="flex items-center gap-3 text-2xl font-bold mb-6">
              <span>${product.price}</span>
              {product.oldPrice && (
                <>
                  <span className="text-lg text-gray-400 line-through">${product.oldPrice}</span>
                  <span className="bg-red-100 text-red-600 text-sm font-bold px-3 py-1 rounded-full">
                    -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                  </span>
                </>
              )}
            </div>

            <p className="text-gray-600 mb-8">{product.description}</p>

            {product.colors && (
              <div className="mb-6">
                <p className="font-medium mb-3">Select Colors</p>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition ${
                        selectedColor === color ? 'border-black' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color === 'black' ? '#000' : color === 'white' ? '#fff' : color }}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes && (
              <div className="mb-8">
                <p className="font-medium mb-3">Choose Size</p>
                <div className="flex gap-3 flex-wrap">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-full border transition ${
                        selectedSize === size
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-gray-300 hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center border border-gray-300 rounded-full">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-4 hover:bg-gray-100"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-16 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-4 hover:bg-gray-100"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <button className="flex-1 bg-black text-white py-5 rounded-full font-medium hover:bg-gray-800 transition">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}