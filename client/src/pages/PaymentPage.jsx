import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { savePaymentMethod } from '../redux/slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';

const PaymentPage = () => {
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  useEffect(() => {
    if (!shippingAddress.address) {
      navigate('/shipping');
    }
  }, [shippingAddress, navigate]);

  const [paymentMethod, setPaymentMethod] = useState('UPI (GPay / PhonePe / Scanner)');

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <CheckoutSteps step1 step2 step3 />
      
      <div className="bg-white rounded-xl shadow-md p-8 mt-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Payment Method</h2>
        
        <form onSubmit={submitHandler}>
          <div className="space-y-4 mb-8">
            <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <input
                type="radio"
                className="w-5 h-5 text-primary border-gray-300 focus:ring-primary"
                id="UPI"
                name="paymentMethod"
                value="UPI (GPay / PhonePe / Scanner)"
                checked={paymentMethod === 'UPI (GPay / PhonePe / Scanner)'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="ml-3 font-medium text-gray-800">UPI / QR Scanner (GPay, PhonePe, Paytm)</span>
            </label>

            <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <input
                type="radio"
                className="w-5 h-5 text-primary border-gray-300 focus:ring-primary"
                id="Card"
                name="paymentMethod"
                value="Credit / Debit Card"
                checked={paymentMethod === 'Credit / Debit Card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="ml-3 font-medium text-gray-800">Credit Card / Debit Card</span>
            </label>

            <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <input
                type="radio"
                className="w-5 h-5 text-primary border-gray-300 focus:ring-primary"
                id="NetBanking"
                name="paymentMethod"
                value="Net Banking"
                checked={paymentMethod === 'Net Banking'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="ml-3 font-medium text-gray-800">Net Banking</span>
            </label>

            <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <input
                type="radio"
                className="w-5 h-5 text-primary border-gray-300 focus:ring-primary"
                id="COD"
                name="paymentMethod"
                value="Cash on Delivery (COD)"
                checked={paymentMethod === 'Cash on Delivery (COD)'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="ml-3 font-medium text-gray-800">Cash on Delivery (COD)</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white font-bold py-4 rounded-lg shadow-lg hover:bg-green-700 transition-colors"
          >
            Continue to Place Order
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;
