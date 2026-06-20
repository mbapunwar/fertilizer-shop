import { Link } from 'react-router-dom';
import { useGetOrdersQuery, useDeliverOrderMutation } from '../../redux/slices/ordersApiSlice';
import { toast } from 'react-toastify';

const OrderListPage = () => {
  const { data: orders, isLoading, error, refetch } = useGetOrdersQuery();
  const [deliverOrder, { isLoading: isDelivering }] = useDeliverOrderMutation();

  const deliverHandler = async (id) => {
    if (window.confirm('Mark order as delivered?')) {
      try {
        await deliverOrder(id).unwrap();
        toast.success('Order delivered');
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  if (isLoading) return <div className="text-center py-8">Loading orders...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error?.data?.message || error.error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Orders</h2>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
                <th className="px-6 py-4 font-medium">ID</th>
                <th className="px-6 py-4 font-medium">USER</th>
                <th className="px-6 py-4 font-medium">DATE</th>
                <th className="px-6 py-4 font-medium">TOTAL</th>
                <th className="px-6 py-4 font-medium">PAID</th>
                <th className="px-6 py-4 font-medium">DELIVERED</th>
                <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders?.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-500">{order._id}</td>
                  <td className="px-6 py-4 font-medium text-gray-800">{order.user && order.user.name}</td>
                  <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">₹{order.totalAmount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    {order.paymentStatus === 'Completed' ? (
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                        Yes
                      </span>
                    ) : (
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
                        No
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {order.orderStatus === 'Delivered' ? (
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {new Date(order.deliveredAt).toLocaleDateString()}
                      </span>
                    ) : (
                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {order.orderStatus}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-3">
                      <Link 
                        to={`/order/${order._id}`}
                        className="text-primary hover:text-green-700 px-3 py-1 bg-green-50 rounded-md font-medium"
                      >
                        Details
                      </Link>
                      {order.orderStatus !== 'Delivered' && (
                        <button
                          onClick={() => deliverHandler(order._id)}
                          disabled={isDelivering}
                          className="text-blue-500 hover:text-blue-700 px-3 py-1 bg-blue-50 rounded-md font-medium disabled:opacity-50"
                        >
                          Deliver
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {orders?.length === 0 && (
            <div className="text-center py-8 text-gray-500">No orders found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderListPage;
