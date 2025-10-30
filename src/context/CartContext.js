import React, { createContext, useReducer, useMemo } from 'react';

const CartContext = createContext(null);

const initialState = {
  items: {}, // { [productId]: { product, quantity } }
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const product = action.product;
      const id = product.id;
      const prev = state.items[id] || { product, quantity: 0 };
      const next = { ...prev, quantity: prev.quantity + (action.quantity || 1) };
      return { ...state, items: { ...state.items, [id]: next } };
    }
    case 'REMOVE': {
      const id = action.id;
      const nextItems = { ...state.items };
      delete nextItems[id];
      return { ...state, items: nextItems };
    }
    case 'SET_QTY': {
      const { id, quantity } = action;
      const entry = state.items[id];
      if (!entry) return state;
      if (quantity <= 0) {
        const next = { ...state.items };
        delete next[id];
        return { ...state, items: next };
      }
      return { ...state, items: { ...state.items, [id]: { ...entry, quantity } } };
    }
    case 'CLEAR':
      return initialState;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const actions = useMemo(() => ({
    add: (product, quantity = 1) => dispatch({ type: 'ADD', product, quantity }),
    remove: (id) => dispatch({ type: 'REMOVE', id }),
    setQty: (id, quantity) => dispatch({ type: 'SET_QTY', id, quantity }),
    clear: () => dispatch({ type: 'CLEAR' }),
  }), []);

  const computed = useMemo(() => {
    const itemsArray = Object.values(state.items);
    const itemCount = itemsArray.reduce((s, it) => s + it.quantity, 0);
    const total = itemsArray.reduce((s, it) => s + it.quantity * (it.product.price || 0), 0);
    return { itemsArray, itemCount, total };
  }, [state.items]);

  return (
    <CartContext.Provider value={{ state, ...actions, ...computed }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;
