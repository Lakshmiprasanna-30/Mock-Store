import { combineReducers } from 'redux';

const initialAuthState = { user: null };
const authReducer = (state = initialAuthState, action) => {
  switch (action.type) {
    case 'LOGIN':
    case 'SIGNUP':
      return { ...state, user: action.payload };
    case 'LOGOUT':
      return { ...state, user: null };
    default:
      return state;
  }
};

const initialCartState = { items: [] };
const cartReducer = (state = initialCartState, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existing = state.items.find(item => item.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id ? { ...item, qty: item.qty + 1 } : item
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: 1 }] };
    
    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items.map(item => 
          item.id === action.payload.id ? { ...item, qty: action.payload.qty } : item
        ).filter(item => item.qty > 0)
      };

    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(item => item.id !== action.payload) };

    case 'CLEAR_CART':
      return { ...state, items: [] };

    default:
      return state;
  }
};

// --- PRODUCTS REDUCER ---
const initialProductsState = { items: [] };

const productsReducer = (state = initialProductsState, action) => {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, items: action.payload };
    default:
      return state;
  }
};

export const rootReducer = combineReducers({
  auth: authReducer,
  cart: cartReducer,
   products: productsReducer,
});