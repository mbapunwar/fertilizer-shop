import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaTrash, FaArrowRight } from 'react-icons/fa';
import { addToCart, removeFromCart } from '../redux/slices/cartSlice';

const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const addToCartHandler = async (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
  };

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    navigate('/login?redirect=/shipping');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <p className="text-xl text-gray-600 mb-6">Your cart is empty.</p>
          <Link 
            to="/" 
            className="inline-block bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition-colors shadow-lg"
          >
            Go Back to Shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col sm:flex-row items-center gap-4">
                <Link to={`/product/${item._id}`} className="shrink-0">
                  <img 
                    src={item.images && item.images[0]?.url ? item.images[0].url : 'https://via.placeholder.com/150'} 
                    alt={item.productName} 
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                </Link>
                
                <div className="flex-1 text-center sm:text-left">
                  <Link to={`/product/${item._id}`} className="text-lg font-bold text-gray-800 hover:text-primary transition-colors line-clamp-2">
                    {item.productName}
                  </Link>
                  <p className="text-gray-500 text-sm mt-1">{item.brand}</p>
                </div>

                <div className="text-lg font-bold text-gray-800">
                  ₹{item.price.toFixed(2)}
                </div>

                <div className="flex items-center border border-gray-200 rounded-md">
                  <button 
                    onClick={() => addToCartHandler(item, item.qty > 1 ? item.qty - 1 : 1)}
                    className="px-3 py-1 font-bold text-gray-600 hover:text-primary transition-colors"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-semibold text-gray-800">
                    {item.qty}
                  </span>
                  <button 
                    onClick={() => addToCartHandler(item, item.qty < item.stock ? item.qty + 1 : item.stock)}
                    className="px-3 py-1 font-bold text-gray-600 hover:text-primary transition-colors"
                  >
                    +
                  </button>
                </div>

                <button 
                  onClick={() => removeFromCartHandler(item._id)}
                  className="p-3 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  title="Remove from cart"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center text-gray-600">
                  <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                  <span className="font-semibold text-gray-800">
                    ₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}
                  </span>
                </div>
                <p className="text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
              </div>

              <button 
                onClick={checkoutHandler}
                disabled={cartItems.length === 0}
                className="w-full bg-primary text-white font-bold py-4 rounded-lg shadow-lg hover:bg-green-700 transition-colors flex justify-center items-center space-x-2 disabled:bg-gray-400 disabled:shadow-none"
              >
                <span>Proceed to Checkout</span>
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
