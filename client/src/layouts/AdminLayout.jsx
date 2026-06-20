import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { FaBox, FaUsers, FaChartLine, FaClipboardList, FaTags, FaHeadset, FaSignOutAlt, FaRobot } from 'react-icons/fa';
import { useLogoutMutation } from '../redux/slices/usersApiSlice';
import { logout } from '../redux/slices/authSlice';

const AdminLayout = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!userInfo || userInfo.role !== 'admin') {
      navigate('/login');
    }
  }, [userInfo, navigate]);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-primary-dark text-white flex flex-col shadow-xl print:hidden">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-2xl font-bold tracking-wider">Admin Panel</h2>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          <Link to="/admin/dashboard" className="flex items-center space-x-3 px-4 py-3 rounded-md hover:bg-white/10 transition-colors">
            <FaChartLine />
            <span>Dashboard</span>
          </Link>
          <Link to="/admin/products" className="flex items-center space-x-3 px-4 py-3 rounded-md hover:bg-white/10 transition-colors">
            <FaBox />
            <span>Products</span>
          </Link>
          <Link to="/admin/ai-stocks" className="flex items-center space-x-3 px-4 py-3 rounded-md hover:bg-white/10 transition-colors text-orange-400 font-extrabold border border-orange-400/30 bg-orange-400/5 animate-pulse-slow">
            <FaRobot />
            <span>AI Stock Optimizer</span>
          </Link>
          <Link to="/admin/pos" className="flex items-center space-x-3 px-4 py-3 bg-secondary text-white rounded-md hover:bg-orange-600 transition-colors shadow font-bold">
            <FaClipboardList />
            <span>Point of Sale (POS)</span>
          </Link>
          <Link to="/admin/categories" className="flex items-center space-x-3 px-4 py-3 rounded-md hover:bg-white/10 transition-colors">
            <FaTags />
            <span>Categories</span>
          </Link>
          <Link to="/admin/orders" className="flex items-center space-x-3 px-4 py-3 rounded-md hover:bg-white/10 transition-colors">
            <FaClipboardList />
            <span>Orders</span>
          </Link>
          <Link to="/admin/users" className="flex items-center space-x-3 px-4 py-3 rounded-md hover:bg-white/10 transition-colors">
            <FaUsers />
            <span>Users</span>
          </Link>
          <Link to="/admin/tickets" className="flex items-center space-x-3 px-4 py-3 rounded-md hover:bg-white/10 transition-colors">
            <FaHeadset />
            <span>Support Tickets</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-white/10 space-y-2">
          <button 
            onClick={logoutHandler}
            className="flex items-center space-x-3 px-4 py-3 rounded-md w-full text-left text-red-400 hover:bg-white/10 hover:text-red-300 transition-colors font-semibold"
          >
            <FaSignOutAlt />
            <span>Secure Logout</span>
          </button>
          <Link to="/" className="block px-4 py-2 mt-2 text-sm text-gray-400 hover:text-white transition-colors">
            &larr; Return to Public Shop
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center print:hidden">
          <h1 className="text-xl font-semibold text-gray-800">Agro Fertilizer Admin</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 font-medium">{userInfo?.name}</span>
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
              {userInfo?.name?.charAt(0)}
            </div>
          </div>
        </header>
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
