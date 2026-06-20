import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FaShoppingCart, FaUser, FaHeart, FaHeadset } from 'react-icons/fa';
import { useLogoutMutation } from '../redux/slices/usersApiSlice';
import { logout } from '../redux/slices/authSlice';
import SearchBox from './SearchBox';

const Header = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <header className="bg-gradient-to-r from-green-900 via-primary to-green-900 text-white shadow-2xl sticky top-0 z-50 border-b border-white/10 backdrop-blur-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3 group">
          <img src="/logo.png" alt="Shivam KSK Logo" className="h-14 w-14 object-contain rounded-full border-2 border-white/20 shadow-lg group-hover:scale-110 transition-transform duration-300 bg-white" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-orange-400 tracking-[0.2em] uppercase mb-0.5">Premium Agro Shop</span>
            <span className="text-2xl md:text-3xl font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 group-hover:from-orange-200 group-hover:to-orange-400 transition-all duration-300">
              SHIVAM KSK
            </span>
          </div>
        </Link>

        <div className="hidden md:block">
          <SearchBox />
        </div>

        <nav className="hidden lg:flex space-x-8 items-center">
          <Link to="/" className="font-semibold text-gray-100 hover:text-orange-400 transition-colors uppercase text-sm tracking-wider">Home</Link>
          <a href="/#shop" className="font-semibold text-gray-100 hover:text-orange-400 transition-colors uppercase text-sm tracking-wider">Products</a>
          <Link to="/about" className="font-semibold text-gray-100 hover:text-orange-400 transition-colors uppercase text-sm tracking-wider">About Us</Link>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chatbot'))}
            className="font-semibold text-orange-400 hover:text-orange-300 transition-colors uppercase text-sm tracking-wider flex items-center space-x-1.5 cursor-pointer bg-transparent border-none focus:outline-none"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
            </span>
            <span>AI Advisor</span>
          </button>
        </nav>

        <div className="flex items-center space-x-6">
          {userInfo && (
            <>
              <Link to="/wishlist" className="hover:text-secondary transition-colors" title="Wishlist">
                <FaHeart size={22} />
              </Link>
              <Link to="/support" className="hover:text-secondary transition-colors" title="Support">
                <FaHeadset size={22} />
              </Link>
            </>
          )}

          <Link to="/cart" className="relative hover:text-secondary transition-colors">
            <FaShoppingCart size={24} />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                {cartItems.reduce((a, c) => a + c.qty, 0)}
              </span>
            )}
          </Link>

          {userInfo ? (
            <div className="flex items-center space-x-4">
              {userInfo.role === 'admin' && (
                <Link to="/admin/dashboard" className="text-sm bg-white/20 px-3 py-1 rounded hover:bg-white/30 transition-colors">
                  Admin Panel
                </Link>
              )}
              <Link to="/profile" className="flex items-center space-x-2 hover:text-secondary transition-colors">
                <FaUser size={20} />
                <span className="hidden sm:inline">{userInfo.name}</span>
              </Link>
              <button 
                onClick={logoutHandler}
                className="text-sm font-bold text-white hover:text-red-300 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link to="/login" className="flex items-center space-x-2 hover:text-secondary transition-colors">
                <FaUser size={20} />
                <span className="hidden sm:inline">Sign In</span>
              </Link>
              <div className="border-l border-white/30 h-6"></div>
              <Link to="/admin-login" className="text-sm bg-white/20 px-3 py-1.5 rounded hover:bg-white/30 transition-colors font-bold uppercase tracking-wide">
                Admin
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
