import { createSlice } from '@reduxjs/toolkit';

const addDecimals = (num) => {
    return (Math.round(num * 100) / 100).toFixed(2);
};

const updateCart = (state) => {
    state.itemsPrice = addDecimals(state.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0));
    state.shippingPrice = addDecimals(state.itemsPrice > 500 ? 0 : 50);
    state.taxPrice = addDecimals(Number(0.15 * state.itemsPrice));
    state.totalPrice = (
        Number(state.itemsPrice) + 
        Number(state.shippingPrice) + 
        Number(state.taxPrice)
    ).toFixed(2);
    
    localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    localStorage.setItem('cartState', JSON.stringify(state));
};

const cartStateFromStorage = localStorage.getItem('cartState') 
    ? JSON.parse(localStorage.getItem('cartState')) 
    : {
        cartItems: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [],
        shippingAddress: localStorage.getItem('shippingAddress') ? JSON.parse(localStorage.getItem('shippingAddress')) : {},
        paymentMethod: 'Online',
        itemsPrice: 0,
        shippingPrice: 0,
        taxPrice: 0,
        totalPrice: 0
    };

const initialState = cartStateFromStorage;

// Ensure initial state has computed prices if there are items
if (initialState.cartItems.length > 0 && !initialState.itemsPrice) {
    updateCart(initialState);
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = action.payload;
            const existItem = state.cartItems.find((x) => x._id === item._id);

            if (existItem) {
                state.cartItems = state.cartItems.map((x) => x._id === existItem._id ? item : x);
            } else {
                state.cartItems = [...state.cartItems, item];
            }
            updateCart(state);
        },
        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
            updateCart(state);
        },
        saveShippingAddress: (state, action) => {
            state.shippingAddress = action.payload;
            localStorage.setItem('shippingAddress', JSON.stringify(action.payload));
            updateCart(state);
        },
        savePaymentMethod: (state, action) => {
            state.paymentMethod = action.payload;
            localStorage.setItem('paymentMethod', JSON.stringify(action.payload));
            updateCart(state);
        },
        clearCartItems: (state) => {
            state.cartItems = [];
            localStorage.removeItem('cartItems');
            updateCart(state);
        },
    },
});

export const { addToCart, removeFromCart, saveShippingAddress, savePaymentMethod, clearCartItems } = cartSlice.actions;
export default cartSlice.reducer;
