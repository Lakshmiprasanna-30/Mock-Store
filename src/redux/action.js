export const login = (user) => ({
     type: 'LOGIN', payload: user 
    });
export const signup = (user) => ({ 
    type: 'SIGNUP', payload: user 
});
export const logout = () => ({
     type: 'LOGOUT' 
    });

export const addToCart = (product) => ({ 
    type: 'ADD_TO_CART', payload: product
 });
export const updateQty = (id, qty) => ({
     type: 'UPDATE_QTY', payload: { id, qty } 
    });
export const removeItem = (id) => ({
     type: 'REMOVE_ITEM', payload: id
     });
export const clearCart = () => ({ 
    type: 'CLEAR_CART' 
});
export const setProducts = (products) => ({
  type: 'SET_PRODUCTS',
  payload: products,
});