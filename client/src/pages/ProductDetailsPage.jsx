import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaArrowLeft, FaStar } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useGetProductDetailsQuery, useCreateReviewMutation } from '../redux/slices/productsApiSlice';
import { addToCart } from '../redux/slices/cartSlice';

const ProductDetailsPage = () => {
  const { id: productId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const { userInfo } = useSelector((state) => state.auth);

  const { data: product, isLoading, error, refetch } = useGetProductDetailsQuery(productId, { skip: !userInfo });
  const [createReview, { isLoading: isReviewing }] = useCreateReviewMutation();

  const submitReviewHandler = async (e) => {
    e.preventDefault();
    try {
      await createReview({
        productId,
        rating,
        comment,
      }).unwrap();
      refetch();
      toast.success('Review submitted successfully');
      setRating(0);
      setComment('');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    toast.success('Added to cart');
    navigate('/cart');
  };

  if (!userInfo) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md p-12 text-center border-t-4 border-primary">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Members Only Content</h2>
          <p className="text-gray-600 mb-8 text-lg">You must be logged in to view product details.</p>
          <Link to={`/login?redirect=/product/${productId}`} className="bg-primary text-white px-8 py-3 rounded-md font-bold hover:bg-primary-dark transition-colors inline-block">
            Sign In to View Product
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) return <div className="text-center py-16 text-xl">Loading product...</div>;
  if (error) return <div className="text-center py-16 text-red-500">{error?.data?.message || error.error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center space-x-2 text-primary hover:text-green-700 font-medium mb-8">
        <FaArrowLeft />
        <span>Back to Shop</span>
      </Link>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="p-8 bg-white border-r border-gray-100 flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-green-50 to-transparent opacity-50"></div>
            <img 
              src={product.images && product.images.length > 0 ? product.images[0].url : 'https://via.placeholder.com/600'} 
              alt={product.productName} 
              className="max-w-full h-auto rounded-lg shadow-xl object-contain relative z-10 transform group-hover:scale-105 transition-transform duration-500"
              style={{ maxHeight: '500px' }}
            />
          </div>

          {/* Product Details */}
          <div className="p-8 flex flex-col justify-center">
            <div className="mb-2">
              <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full tracking-wide">
                {product.brand}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.productName}</h1>
            
            <div className="flex items-center mb-6">
              <span className="text-3xl font-bold text-primary-dark mr-4">₹{product.price.toFixed(2)}</span>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <p className="text-gray-600 mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Category</p>
                <p className="font-semibold text-gray-800">{product.category?.name || product.category}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-500 mb-1">SKU</p>
                <p className="font-semibold text-gray-800">{product.SKU}</p>
              </div>
            </div>

            {product.stock > 0 && (
              <div className="flex items-center space-x-6">
                <div className="flex items-center border-2 border-gray-200 rounded-lg">
                  <button 
                    onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                    className="px-4 py-2 text-xl font-bold text-gray-600 hover:text-primary transition-colors"
                  >
                    -
                  </button>
                  <input 
                    type="number" 
                    value={qty} 
                    readOnly
                    className="w-16 text-center font-bold text-lg border-x-2 border-gray-200 py-2 focus:outline-none"
                  />
                  <button 
                    onClick={() => setQty(qty < product.stock ? qty + 1 : product.stock)}
                    className="px-4 py-2 text-xl font-bold text-gray-600 hover:text-primary transition-colors"
                  >
                    +
                  </button>
                </div>
                <button 
                  onClick={addToCartHandler}
                  className="flex-1 bg-secondary text-white py-4 rounded-lg font-bold text-lg shadow-lg shadow-orange-500/30 hover:bg-orange-600 hover:shadow-orange-600/40 transition-all transform hover:-translate-y-1"
                >
                  Add to Cart
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-12 bg-white rounded-2xl shadow-xl overflow-hidden p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Reviews List */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Customer Reviews</h2>
            {product.reviews.length === 0 && (
              <div className="bg-gray-50 text-gray-600 p-4 rounded-lg">No reviews yet</div>
            )}
            <div className="space-y-6">
              {product.reviews.map((review) => (
                <div key={review._id} className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                  <div className="flex justify-between items-center mb-2">
                    <strong className="text-lg text-gray-800">{review.name}</strong>
                    <div className="flex text-yellow-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">{new Date(review.createdAt).toLocaleDateString()}</p>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Write a Review */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Write a Review</h2>
            {userInfo ? (
              <form onSubmit={submitReviewHandler} className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <select 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    required
                  >
                    <option value="">Select...</option>
                    <option value="1">1 - Poor</option>
                    <option value="2">2 - Fair</option>
                    <option value="3">3 - Good</option>
                    <option value="4">4 - Very Good</option>
                    <option value="5">5 - Excellent</option>
                  </select>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                  <textarea 
                    rows="4"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    placeholder="Share your thoughts about this product..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  disabled={isReviewing}
                  className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400"
                >
                  {isReviewing ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div className="bg-blue-50 text-blue-800 p-6 rounded-xl border border-blue-100">
                Please <Link to="/login" className="font-bold underline">sign in</Link> to write a review.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
