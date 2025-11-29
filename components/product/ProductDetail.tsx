import Image from 'next/image';
import { Star, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/lib/store/slices/cartSlice';
import { Product } from '@/data/products';

export default function ProductDetail({ product }: { product: Product }) {
  const dispatch = useDispatch();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-3xl aspect-square relative overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-8"
            />
          </div>
        </div>

        <div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
            ))}
            <span className="text-lg ml-2">{product.rating}/5</span>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <span className="text-4xl font-bold">${product.price}</span>
            {product.oldPrice && (
              <>
                <span className="text-2xl text-gray-400 line-through">${product.oldPrice}</span>
                <Badge variant="destructive" className="text-lg">
                  -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                </Badge>
              </>
            )}
          </div>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3">Select Colors</h3>
              <div className="flex gap-3">
                {product.colors?.map(color => (
                  <button key={color} className={`w-10 h-10 rounded-full border-2 ${color === 'black' ? 'bg-black' : color === 'white' ? 'bg-white border-gray-300' : 'bg-gray-600'}`} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Choose Size</h3>
              <div className="flex gap-3">
                {product.sizes?.map(size => (
                  <button key={size} className="px-4 py-2 border rounded-full hover:bg-black hover:text-white transition">
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-10">
            <Button
              onClick={() => dispatch(addToCart(product))}
              size="lg"
              className="flex-1 bg-black hover:bg-gray-800 text-white rounded-full py-7 text-lg"
            >
              <ShoppingCart className="mr-3" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}