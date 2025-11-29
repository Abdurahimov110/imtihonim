import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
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
      }>
    ) {
      const { id, name, price, image } = action.payload;

      const existing = state.items.find((item) => item.id === id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          id,
          name,
          price,
          image,
          quantity: 1,
        });
      }

      state.total = calculateTotal(state.items);
    },

    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      state.total = calculateTotal(state.items);
    },

    updateQuantity(
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) {
      const item = state.items.find((i) => i.id === action.payload.id);

      if (item) {
        if (action.payload.quantity > 0) {
          item.quantity = action.payload.quantity;
        } else {
          state.items = state.items.filter((i) => i.id !== action.payload.id);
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