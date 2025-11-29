'use client';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/lib/store/store';
import { updateQuantity, removeFromCart } from '@/lib/store/slices/cartSlice';
import { Trash2, Minus, Plus } from 'lucide-react';

export default function CartPage() {
  const dispatch = useDispatch();
  const { items, total } = useSelector((state: RootState) => state.cart);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * 0.20;
  const deliveryFee = 15;
  const finalTotal = subtotal - discount + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">YOUR CART</h1>
          <p className="text-xl text-gray-600">No prodact</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10">YOUR CART</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-6 hover:shadow-md transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-contain rounded-lg"
                />

                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Size: Large • Color: White
                  </p>
                  <p className="text-2xl font-bold mt-3">${item.price}</p>
                </div>

                <div className="flex flex-col items-end gap-6">
                  {/* Kalichestvasi bu */}
                  <div className="flex items-center gap-4 bg-gray-100 rounded-full px-4 py-2">
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity - 1,
                          })
                        )
                      }
                      className="w-8 h-8 rounded-full hover:bg-gray-300 transition flex items-center justify-center"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity + 1,
                          })
                        )
                      }
                      className="w-8 h-8 rounded-full hover:bg-gray-300 transition flex items-center justify-center"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* ochirib tashash */}
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    <Trash2 className="w-6 h-6" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ondegi knopka Order Summary si */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl w-[550] shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold mb-8">Order Summary</h2>

              <div className="space-y-4 text-lg">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-red-600">
                  <span>Discount (-20%)</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-semibold">${deliveryFee}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-3">
                <input
                  type="text"
                  placeholder="Add promo code"
                  className="flex-1 px-5 py-4 border border-gray-300 rounded-full text-center focus:outline-none focus:border-gray-500"
                />
                <button className="px-8 py-4 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition">
                  Apply
                </button>
              </div>

              <button className="w-full mt-8 bg-black text-white py-5 rounded-full text-xl font-semibold hover:bg-gray-800 transition flex items-center justify-center gap-3">
                Go to Checkout
                <span className="text-2xl">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}