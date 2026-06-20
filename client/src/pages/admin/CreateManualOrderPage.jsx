import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useGetProductsQuery } from '../../redux/slices/productsApiSlice';
import { useCreateManualOrderMutation } from '../../redux/slices/ordersApiSlice';
import { FaPlus, FaTrash } from 'react-icons/fa';

const CreateManualOrderPage = () => {
  const navigate = useNavigate();
  const { data: productData } = useGetProductsQuery({ pageSize: 100 });
  const [createManualOrder, { isLoading: isCreating }] = useCreateManualOrderMutation();

  const [farmerName, setFarmerName] = useState('');
  const [farmerPhone, setFarmerPhone] = useState('');
  const [farmerAddress, setFarmerAddress] = useState('');
  
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedQty, setSelectedQty] = useState(1);
  const [cart, setCart] = useState([]);

  const products = productData?.products || [];

  const addToCart = () => {
    if (!selectedProductId) return;
    const product = products.find(p => p._id === selectedProductId);
    if (!product) return;

    const qty = Number(selectedQty);
    if (qty <= 0) {
      toast.error('Quantity must be at least 1');
      return;
    }
    if (!Number.isInteger(qty)) {
      toast.error('Quantity must be a whole number');
      return;
    }

    if (qty > product.stock) {
      toast.error(`Only ${product.stock} items left in stock!`);
      return;
    }

    const existItem = cart.find(x => x.product === product._id);
    if (existItem) {
      if (existItem.quantity + qty > product.stock) {
        toast.error(`Cannot add more items. Total exceeds available stock of ${product.stock}!`);
        return;
      }
      setCart(cart.map(x => x.product === existItem.product ? { ...existItem, quantity: existItem.quantity + qty } : x));
    } else {
      setCart([...cart, { 
        product: product._id, 
        name: product.productName, 
        price: product.price, 
        image: product.images && product.images[0] ? product.images[0].url : 'https://via.placeholder.com/300',
        quantity: qty 
      }]);
    }
    setSelectedProductId('');
    setSelectedQty(1);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(x => x.product !== id));
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.quantity * item.price, 0);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      toast.error('Please add products to the bill');
      return;
    }
    if (!farmerName || !farmerName.trim()) {
      toast.error('Farmer name is required');
      return;
    }
    if (!farmerPhone) {
      toast.error('Farmer phone number is required');
      return;
    }
    if (!/^\d{10}$/.test(farmerPhone.toString().trim())) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    try {
      const res = await createManualOrder({
        farmerName: farmerName.trim(),
        farmerPhone: farmerPhone.toString().trim(),
        farmerAddress: farmerAddress.trim(),
        products: cart,
        totalAmount
      }).unwrap();
      
      toast.success('Manual Order Generated Successfully!');
      navigate(`/order/${res._id}`); // Navigate to the bill view
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Point of Sale (Manual Bill)</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Customer Details Form */}
        <div className="bg-white rounded-xl shadow-md p-6 h-fit">
          <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">Walk-in Farmer Details</h3>
          <form onSubmit={submitHandler} className="space-y-4">
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Farmer Name</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
                value={farmerName}
                onChange={(e) => setFarmerName(e.target.value)}
                placeholder="e.g. Ramesh Kumar"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Mobile Number *</label>
              <input
                type="number"
                required
                className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
                value={farmerPhone}
                onChange={(e) => setFarmerPhone(e.target.value)}
                placeholder="10-digit mobile number"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Village / Address</label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
                value={farmerAddress}
                onChange={(e) => setFarmerAddress(e.target.value)}
                placeholder="e.g. Shirur"
              />
            </div>
            
            <button
              type="submit"
              disabled={isCreating || cart.length === 0}
              className="w-full bg-primary hover:bg-green-700 text-white font-bold py-3 px-4 rounded transition-colors mt-6 disabled:opacity-50"
            >
              {isCreating ? 'Generating Bill...' : 'Generate Bill & Pay (Cash)'}
            </button>
          </form>
        </div>

        {/* Add Products & Cart Section */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">Add Items to Bill</h3>
          
          <div className="flex gap-2 mb-6">
            <select
              className="flex-1 px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
            >
              <option value="">-- Select Product --</option>
              {products.map(p => (
                <option key={p._id} value={p._id}>
                  {p.productName} (₹{p.price}) - Stock: {p.stock}
                </option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              step="1"
              className="w-20 px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
              value={selectedQty}
              onChange={(e) => setSelectedQty(e.target.value)}
            />
            <button
              type="button"
              onClick={addToCart}
              disabled={!selectedProductId}
              className="bg-secondary text-white px-4 py-2 rounded-md hover:bg-orange-600 disabled:opacity-50"
            >
              <FaPlus />
            </button>
          </div>

          <div className="mt-8">
            <h4 className="font-bold text-gray-700 mb-4">Current Bill Items</h4>
            {cart.length === 0 ? (
              <p className="text-gray-500 italic">No items added to bill yet.</p>
            ) : (
              <ul className="space-y-3 mb-6">
                {cart.map(item => (
                  <li key={item.product} className="flex justify-between items-center border-b pb-2">
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-800">{item.name}</span>
                      <span className="text-sm text-gray-500">{item.quantity} x ₹{item.price} = ₹{(item.quantity * item.price).toFixed(2)}</span>
                    </div>
                    <button onClick={() => removeFromCart(item.product)} className="text-red-500 hover:text-red-700">
                      <FaTrash />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            
            {cart.length > 0 && (
              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-xl font-bold text-gray-800">
                  <span>Total Amount:</span>
                  <span>₹{totalAmount.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateManualOrderPage;
