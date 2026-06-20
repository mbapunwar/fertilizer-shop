import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useGetProductsQuery } from '../redux/slices/productsApiSlice';
import ProductCard from '../components/ProductCard';
import Paginate from '../components/Paginate';

const HomePage = () => {
  const { keyword, pageNumber } = useParams();
  const { userInfo } = useSelector((state) => state.auth);
  const { data, isLoading, error } = useGetProductsQuery({ keyword, pageNumber: pageNumber || 1 }, { skip: !userInfo });

  return (
    <div>
      {/* Hero Section */}
      {!keyword && (
        <div className="bg-primary-dark text-white rounded-xl p-8 mb-12 flex flex-col md:flex-row items-center justify-between shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-secondary opacity-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-green-500 opacity-20 blur-3xl"></div>
          
          <div className="md:w-1/2 mb-8 md:mb-0 relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Premium Fertilizers for <span className="text-secondary">Bountiful Harvests</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-200 leading-relaxed max-w-lg">
              Discover our wide range of organic and inorganic fertilizers formulated to give your crops exactly what they need for maximum yield and vibrant growth.
            </p>
            <div className="flex gap-4">
              <a href="#shop" className="bg-secondary text-white px-8 py-4 rounded-lg font-bold hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-500/50 transform hover:-translate-y-1">
                Shop Now
              </a>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center relative z-10">
            <div className="relative">
              <div className="absolute inset-0 bg-white/10 rounded-full blur-xl transform scale-110"></div>
              <img 
                src="/hero-custom.png" 
                alt="Fertilizer Sprout" 
                className="w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-8 border-white/20 shadow-2xl relative z-10"
              />
            </div>
          </div>
        </div>
      )}

      {/* Featured Categories */}
      {!keyword && userInfo && (
        <>
          <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Shop by Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              {name: 'Organic', desc: '100% natural nutrients', icon: '🌱', bg: 'bg-gradient-to-br from-green-50 to-green-200 border-green-500 text-green-900'}, 
              {name: 'Inorganic', desc: 'Fast-acting formulas', icon: '⚗️', bg: 'bg-gradient-to-br from-blue-50 to-blue-200 border-blue-500 text-blue-900'}, 
              {name: 'Biofertilizer', desc: 'Living microorganisms', icon: '🦠', bg: 'bg-gradient-to-br from-purple-50 to-purple-200 border-purple-500 text-purple-900'}, 
              {name: 'Pesticides', desc: 'Protect your crops', icon: '🛡️', bg: 'bg-gradient-to-br from-red-50 to-red-200 border-red-500 text-red-900'}
            ].map((cat) => (
              <Link to={`/search/${cat.name}`} key={cat.name} className={`rounded-xl shadow-md p-6 text-center cursor-pointer hover:shadow-xl transition-all border-t-4 ${cat.bg} transform hover:-translate-y-2 block`}>
                <div className="text-5xl mb-4 drop-shadow-sm">{cat.icon}</div>
                <h3 className="text-xl font-black mb-2 tracking-wide">{cat.name}</h3>
                <p className="opacity-80 text-sm font-semibold">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* Latest Products */}
      <div id="shop" className="scroll-mt-24">
      {!userInfo ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center border-t-4 border-primary">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Members Only Catalog</h2>
          <p className="text-gray-600 mb-8 text-lg">You must be logged in to view our exclusive fertilizer products and pricing.</p>
          <Link to="/login" className="bg-primary text-white px-8 py-3 rounded-md font-bold hover:bg-primary-dark transition-colors inline-block">
            Sign In to View Products
          </Link>
        </div>
      ) : (
        <>
          <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
            {keyword ? `Search Results for "${keyword}"` : 'Latest Arrivals'}
          </h2>
          
          {isLoading ? (
            <div className="text-center text-gray-500 py-12">Loading products...</div>
          ) : error ? (
            <div className="text-center text-red-500 py-12">{error?.data?.message || error.error}</div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
                {data?.products?.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
              <Paginate pages={data?.pages} page={data?.page} keyword={keyword ? keyword : ''} />
            </>
          )}
        </>
      )}
      </div>
    </div>
  );
};

export default HomePage;
  
