import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  color: string;
  size: string;
}

interface CartState {
  items: CartItem[];
  wishlist: number[];
  total: number;
}

const initialState: CartState = {
  items: [],
  wishlist: [],
  total: 0,
};

function calculateTotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<{
        id: number;
        name: string;
        price: number;
        image: string;
        color: string;
        size: string;
      }>
    ) {
      const { id, name, price, image, color, size } = action.payload;
      const existing = state.items.find(
        (item) => item.id === id && item.color === color && item.size === size
      );
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          id,
          name,
          price,
          image,
          quantity: 1,
          color,
          size,
        });
      }
      state.total = calculateTotal(state.items);
    },
    removeFromCart(state, action: PayloadAction<{ id: number; color: string; size: string }>) {
      const { id, color, size } = action.payload;
      state.items = state.items.filter(
        (item) => !(item.id === id && item.color === color && item.size === size)
      );
      state.total = calculateTotal(state.items);
    },
    updateQuantity(
      state,
      action: PayloadAction<{ id: number; quantity: number; color: string; size: string }>
    ) {
      const { id, quantity, color, size } = action.payload;
      const item = state.items.find(
        (i) => i.id === id && i.color === color && i.size === size
      );
      if (item) {
        if (quantity > 0) {
          item.quantity = quantity;
        } else {
          state.items = state.items.filter(
            (i) => !(i.id === id && i.color === color && i.size === size)
          );
        }
      }
      state.total = calculateTotal(state.items);
    },
    toggleWishlist(state, action: PayloadAction<number>) {
      const id = action.payload;
      if (state.wishlist.includes(id)) {
        state.wishlist = state.wishlist.filter((w) => w !== id);
      } else {
        state.wishlist.push(id);
      }
    },
    clearCart(state) {
      state.items = [];
      state.wishlist = [];
      state.total = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  toggleWishlist,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;