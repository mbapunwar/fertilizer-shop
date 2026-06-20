import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { FaPrint, FaQrcode } from 'react-icons/fa';
import { useGetOrderDetailsQuery, usePayOrderMutation, useDeliverOrderMutation } from '../redux/slices/ordersApiSlice';

const OrderDetailsPage = () => {
  const [showQR, setShowQR] = useState(false);
  const { id: orderId } = useParams();

  const { data: order, isLoading, error, refetch } = useGetOrderDetailsQuery(orderId);
  const [payOrder, { isLoading: isPaying }] = usePayOrderMutation();
  const [deliverOrder, { isLoading: isDelivering }] = useDeliverOrderMutation();
  const { userInfo } = useSelector((state) => state.auth);

  const deliverHandler = async () => {
    try {
      await deliverOrder(orderId).unwrap();
      toast.success('Order delivered');
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const payHandler = async () => {
    try {
      await payOrder({ orderId, details: { id: `MOCK_TXN_${Date.now()}` } }).unwrap();
      toast.success('Payment successful');
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  if (isLoading) return <div className="text-center py-16 text-xl">Loading order details...</div>;
  if (error) return <div className="text-center py-16 text-red-500">{error?.data?.message || error.error}</div>;

  return (
    <div className="container mx-auto px-4 py-8 print:p-0">
      <div className="flex justify-between items-center mb-8 print:hidden">
        <h1 className="text-3xl font-bold text-gray-800">Order {order._id}</h1>
        <button
          onClick={() => window.print()}
          className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-6 rounded transition-colors flex items-center gap-2 shadow-lg"
        >
          <FaPrint /> Print / Download Bill
        </button>
      </div>

      <div className="hidden print:block mb-8 border-b-2 border-gray-800 pb-6">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Shivam KSK Fertilizer Shop</h1>
          <p className="text-lg text-gray-700 font-semibold mt-1">Proprietor: Srinivas Kaleshe</p>
          <div className="text-sm text-gray-600 mt-2">
            <p>Email: shivamksk@gmail.com | Phone: +91 9175025834</p>
            <p className="font-medium mt-1">GSTIN: 27ABCDE1234F1Z5</p>
          </div>
        </div>
        
        <div className="bg-gray-100 py-2 text-center border-t border-b border-gray-300 mb-6">
          <h2 className="text-lg font-bold text-gray-800 uppercase tracking-widest">Official Tax Invoice</h2>
        </div>

        <div className="flex justify-between text-sm">
          <div>
            <p className="font-bold text-gray-700 mb-1">Billed To:</p>
            <p className="font-semibold text-gray-900">{order.user.name}</p>
            <p className="text-gray-600">{order.shippingAddress.address}</p>
            <p className="text-gray-600">{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
          </div>
          <div className="text-right">
            <p><span className="font-bold text-gray-700">Invoice Date:</span> {new Date(order.createdAt).toLocaleDateString()}</p>
            <p><span className="font-bold text-gray-700">Order ID:</span> {order._id.substring(0, 10).toUpperCase()}</p>
            <p><span className="font-bold text-gray-700">Payment Status:</span> {order.paymentStatus}</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 print:block print:w-full">
        <div className="lg:col-span-2 space-y-8 print:w-full">
          {/* Shipping Info */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-4">Shipping</h2>
            <p className="text-gray-600 mb-4">
              <strong className="text-gray-800">Name: </strong> {order.user.name}<br/>
              <strong className="text-gray-800">Email: </strong> {order.user.email}<br/>
              <strong className="text-gray-800">Address: </strong>
              {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
              {order.shippingAddress.postalCode}, {order.shippingAddress.country}
            </p>
            {order.orderStatus === 'Delivered' ? (
              <div className="bg-green-100 text-green-800 p-3 rounded font-medium">
                Delivered on {new Date(order.deliveredAt).toLocaleString()}
              </div>
            ) : (
              <div className="bg-red-100 text-red-800 p-3 rounded font-medium">
                Not Delivered
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-4">Payment Method</h2>
            <p className="text-gray-600 mb-4">
              <strong className="text-gray-800">Method: </strong>
              {order.paymentMethod}
            </p>
            {order.paymentStatus === 'Completed' ? (
              <div className="bg-green-100 text-green-800 p-3 rounded font-medium">
                Paid on {order.transactionId}
              </div>
            ) : (
              <div className="bg-red-100 text-red-800 p-3 rounded font-medium">
                Not Paid
              </div>
            )}
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-4">Order Items</h2>
            {order.products.length === 0 ? (
              <p className="text-gray-600">Order is empty</p>
            ) : (
              <div className="space-y-4">
                {order.products.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 py-2 border-b last:border-0 print:border-gray-300">
                    <img 
                      src={item.image || 'https://via.placeholder.com/50'} 
                      alt={item.name} 
                      className="w-12 h-12 object-cover rounded print:hidden"
                    />
                    <div className="flex-1">
                      <Link to={`/product/${item.product}`} className="font-semibold text-gray-800 hover:text-primary transition-colors print:no-underline print:text-black">
                        {item.name}
                      </Link>
                    </div>
                    <div className="text-gray-600 font-medium">
                      {item.quantity} x ₹{item.price.toFixed(2)} = ₹{(item.quantity * item.price).toFixed(2)}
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
                <span className="font-medium text-gray-800">₹{order.itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-600">
                <span>Shipping</span>
                <span className="font-medium text-gray-800">₹{order.shippingPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-600">
                <span>Tax</span>
                <span className="font-medium text-gray-800">₹{order.taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center border-t pt-4 mt-4">
                <span className="text-lg font-bold text-gray-800">Total</span>
                <span className="text-2xl font-bold text-primary-dark">₹{order.totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* UPI QR Code Payment Section */}
            {order.paymentStatus !== 'Completed' && (
              <div className="mb-6 p-4 border border-gray-200 rounded-lg text-center bg-gray-50 print:hidden">
                {!showQR ? (
                  <button
                    type="button"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition-colors shadow flex items-center justify-center gap-2"
                    onClick={() => setShowQR(true)}
                  >
                    <FaQrcode /> Pay Online via UPI
                  </button>
                ) : (
                  <>
                    <h3 className="font-bold text-gray-800 mb-2">Scan & Pay (UPI)</h3>
                    <p className="text-sm text-gray-500 mb-4">Pay via GPay, PhonePe, or Paytm</p>
                    <div className="flex justify-center mb-4">
                      <img 
                        src="/payment-qr.jpg.jpeg"
                        alt="Manmath PhonePe QR Code"
                        className="border-2 border-purple-500 p-1 bg-black rounded-lg shadow-md max-w-[250px]"
                      />
                    </div>
                    <button
                      type="button"
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded transition-colors shadow"
                      onClick={payHandler}
                      disabled={isPaying}
                    >
                      {isPaying ? 'Verifying Payment...' : 'I have completed the payment'}
                    </button>
                    <button
                      type="button"
                      className="w-full text-gray-500 hover:text-gray-700 mt-3 text-sm underline"
                      onClick={() => setShowQR(false)}
                    >
                      Cancel Payment
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Admin Deliver Button */}
            {userInfo && userInfo.role === 'admin' && order.orderStatus !== 'Delivered' && (
              <div className="print:hidden">
                <button
                  type="button"
                  className="w-full bg-primary hover:bg-green-700 text-white font-bold py-3 px-4 rounded transition-colors"
                  onClick={deliverHandler}
                  disabled={isDelivering}
                >
                  {isDelivering ? 'Processing...' : 'Mark As Delivered'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
