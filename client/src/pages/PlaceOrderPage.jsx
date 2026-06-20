import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import CheckoutSteps from '../components/CheckoutSteps';
import { useCreateOrderMutation } from '../redux/slices/ordersApiSlice';
import { clearCartItems } from '../redux/slices/cartSlice';

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate('/shipping');
    } else if (!cart.paymentMethod) {
      navigate('/payment');
    }
  }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

  const [createOrder, { isLoading, error }] = useCreateOrderMutation();

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalAmount: cart.totalPrice,
      }).unwrap();
      
      dispatch(clearCartItems());
      toast.success('Order placed successfully!');
      navigate(`/order/${res._id}`);
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <CheckoutSteps step1 step2 step3 step4 />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Shipping Info */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-4">Shipping</h2>
            <p className="text-gray-600">
              <strong className="text-gray-800">Address: </strong>
              {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
              {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
            </p>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-4">Payment Method</h2>
            <p className="text-gray-600">
              <strong className="text-gray-800">Method: </strong>
              {cart.paymentMethod}
            </p>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-4">Order Items</h2>
            {cart.cartItems.length === 0 ? (
              <p className="text-gray-600">Your cart is empty</p>
            ) : (
              <div className="space-y-4">
                {cart.cartItems.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 py-2 border-b last:border-0">
                    <img 
                      src={item.images && item.images[0]?.url ? item.images[0].url : 'https://via.placeholder.com/50'} 
                      alt={item.productName} 
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <Link to={`/product/${item._id}`} className="font-semibold text-gray-800 hover:text-primary transition-colors">
                        {item.productName}
                      </Link>
                    </div>
                    <div className="text-gray-600 font-medium">
                      {item.qty} x ₹{item.price.toFixed(2)} = ₹{(item.qty * item.price).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center text-gray-600">
                <span>Items</span>
                <span className="font-medium text-gray-800">₹{cart.itemsPrice}</span>
              </div>
              <div className="flex justify-between items-center text-gray-600">
                <span>Shipping</span>
                <span className="font-medium text-gray-800">₹{cart.shippingPrice}</span>
              </div>
              <div className="flex justify-between items-center text-gray-600">
                <span>Tax</span>
                <span className="font-medium text-gray-800">₹{cart.taxPrice}</span>
              </div>

              <div className="flex justify-between items-center border-t pt-4 mt-4">
                <span className="text-lg font-bold text-gray-800">Total</span>
                <span className="text-2xl font-bold text-primary-dark">₹{cart.totalPrice}</span>
              </div>
            </div>

            {error && (
              <div className="mb-4 text-red-500 text-sm bg-red-50 p-3 rounded">
                {error?.data?.message || error.error}
              </div>
            )}

            <button 
              onClick={placeOrderHandler}
              disabled={cart.cartItems.length === 0 || isLoading}
              className="w-full bg-primary text-white font-bold py-4 rounded-lg shadow-lg hover:bg-green-700 transition-colors flex justify-center items-center disabled:bg-gray-400 disabled:shadow-none"
            >
              {isLoading ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderPage;
