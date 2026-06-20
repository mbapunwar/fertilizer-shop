import { Link } from 'react-router-dom';
import { FaTrash, FaShoppingCart } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { 
  useGetWishlistQuery, 
  useRemoveFromWishlistMutation 
} from '../redux/slices/usersApiSlice';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';

const WishlistPage = () => {
  const { data: wishlist, isLoading, error } = useGetWishlistQuery();
  const [removeFromWishlist, { isLoading: isRemoving }] = useRemoveFromWishlistMutation();
  const dispatch = useDispatch();

  const removeFromWishlistHandler = async (id) => {
    try {
      await removeFromWishlist(id).unwrap();
      toast.success('Removed from wishlist');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const addToCartHandler = (product) => {
    dispatch(addToCart({ ...product, qty: 1 }));
    toast.success('Added to cart');
  };

  if (isLoading) return <div className="text-center py-12">Loading wishlist...</div>;
  if (error) return <div className="text-center py-12 text-red-500">{error?.data?.message || error.error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">My Wishlist</h2>

      {wishlist?.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
          <p className="text-gray-500 text-lg mb-6">Your wishlist is empty</p>
          <Link to="/" className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors">
            Go Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist?.map((product) => (
            <div key={product._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all flex flex-col">
              <Link to={`/product/${product._id}`}>
                <img 
                  src={product.images?.[0]?.url || 'https://via.placeholder.com/300?text=No+Image'} 
                  alt={product.productName} 
                  className="w-full h-48 object-cover"
                />
              </Link>
              <div className="p-4 flex flex-col flex-grow">
                <Link to={`/product/${product._id}`}>
                  <h3 className="text-lg font-bold text-gray-800 hover:text-primary mb-2 line-clamp-2">
                    {product.productName}
                  </h3>
                </Link>
                <div className="text-xl font-bold text-gray-900 mb-4 mt-auto">
                  ₹{product.price?.toFixed(2)}
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => addToCartHandler(product)}
                    disabled={product.stock === 0}
                    className="flex-1 bg-primary text-white py-2 rounded-lg font-bold hover:bg-green-700 transition-colors flex items-center justify-center disabled:bg-gray-400"
                  >
                    <FaShoppingCart className="mr-2" /> Add
                  </button>
                  <button 
                    onClick={() => removeFromWishlistHandler(product._id)}
                    disabled={isRemoving}
                    className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-200 transition-colors"
                    title="Remove from wishlist"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
