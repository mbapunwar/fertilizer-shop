import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { useAddToWishlistMutation } from '../redux/slices/usersApiSlice';
import { toast } from 'react-toastify';
import { FaHeart } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector(state => state.auth);
  const [addToWishlist, { isLoading }] = useAddToWishlistMutation();

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty: 1 }));
    toast.success('Added to cart');
  };

  const addToWishlistHandler = async () => {
    if (!userInfo) {
      toast.error('Please login to add to wishlist');
      return;
    }
    try {
      await addToWishlist({ productId: product._id }).unwrap();
      toast.success('Added to wishlist');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full relative transform hover:-translate-y-2">
      <button 
        onClick={addToWishlistHandler}
        disabled={isLoading}
        className="absolute top-2 right-2 z-10 bg-white/80 p-2 rounded-full text-gray-400 hover:text-red-500 transition-colors"
        title="Add to wishlist"
      >
        <FaHeart size={18} />
      </button>
      <Link to={`/product/${product._id}`} className="overflow-hidden relative block">
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
        <img 
          src={product.images && product.images.length > 0 ? product.images[0].url : 'https://via.placeholder.com/300'} 
          alt={product.productName}
          className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/product/${product._id}`}>
          <h3 className="text-lg font-bold text-gray-800 mb-1 hover:text-primary transition-colors line-clamp-2">
            {product.productName}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mb-2">{product.brand}</p>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-primary-dark">₹{product.price.toFixed(2)}</span>
          <button 
            onClick={addToCartHandler}
            disabled={product.stock === 0}
            className="bg-secondary text-white px-3 py-1.5 rounded text-sm font-semibold hover:bg-orange-600 transition-colors disabled:bg-gray-400"
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
