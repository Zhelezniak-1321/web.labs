import { 
  ADD_TO_CART, REMOVE_FROM_CART, UPDATE_QUANTITY, CLEAR_CART, LOAD_CART, LOGOUT 
} from './cartActions';

const initialState = {
  cartItems: [],
};

// Функція для збереження у localStorage під правильним ключем
const saveToStorage = (items) => {
  const userEmail = localStorage.getItem('userEmail');
  const key = userEmail ? `cart_${userEmail}` : 'cart_guest';
  localStorage.setItem(key, JSON.stringify(items));
};

const cartReducer = (state = initialState, action) => {
  let newItems;

  switch (action.type) {
    case LOAD_CART:
      return { ...state, cartItems: action.payload };

    case ADD_TO_CART:
      const existingItem = state.cartItems.find(item => 
        item.id === action.payload.id && item.color === action.payload.color
      );

      if (existingItem) {
        newItems = state.cartItems.map(item =>
          (item.id === action.payload.id && item.color === action.payload.color)
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      } else {
        newItems = [...state.cartItems, { ...action.payload, qty: 1 }];
      }
      saveToStorage(newItems);
      return { ...state, cartItems: newItems };

    case REMOVE_FROM_CART:
      newItems = state.cartItems.filter(item => 
        !(item.id === action.payload.id && item.color === action.payload.color)
      );
      saveToStorage(newItems);
      return { ...state, cartItems: newItems };

    case UPDATE_QUANTITY:
      newItems = state.cartItems.map(item =>
        (item.id === action.payload.id && item.color === action.payload.color)
          ? { ...item, qty: action.payload.qty }
          : item
      );
      saveToStorage(newItems);
      return { ...state, cartItems: newItems };

    case CLEAR_CART:
      saveToStorage([]);
      return { ...state, cartItems: [] };

    case LOGOUT:
      return { ...state, cartItems: [] };

    default:
      return state;
  }
};

export default cartReducer;