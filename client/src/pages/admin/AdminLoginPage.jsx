import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useLoginMutation, useLogoutMutation } from '../../redux/slices/usersApiSlice';
import { setCredentials, logout } from '../../redux/slices/authSlice';
import { toast } from 'react-toastify';
import { FaLock } from 'react-icons/fa';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [login, { isLoading }] = useLoginMutation();
  const [logoutApiCall] = useLogoutMutation();

  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo && userInfo.role === 'admin') {
      navigate('/admin/dashboard');
    }
  }, [navigate, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password }).unwrap();
      
      if (res.role !== 'admin') {
        // Not an admin, log them out immediately
        await logoutApiCall().unwrap();
        dispatch(logout());
        toast.error('Access Denied: You do not have administrator privileges.');
        return;
      }

      dispatch(setCredentials({ ...res }));
      toast.success('Admin login successful');
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[75vh] bg-gray-50 -mx-4 -my-6 px-4 py-6">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-2xl border-t-4 border-primary-dark">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-primary-dark text-white p-4 rounded-full mb-4">
            <FaLock size={32} />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-800">Admin Portal</h2>
          <p className="text-sm text-gray-500 mt-2">Authorized personnel only</p>
        </div>
        
        <form onSubmit={submitHandler} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Admin Email</label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent transition-all"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
            <input
              type="password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent transition-all"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gray-900 text-white py-3 rounded-lg font-bold text-lg hover:bg-gray-800 transition-colors disabled:bg-gray-400 mt-4 shadow-lg"
          >
            {isLoading ? 'Authenticating...' : 'Secure Login'}
          </button>
        </form>
        <div className="mt-6 text-center text-xs text-gray-400">
          Return to <a href="/" className="text-primary hover:underline">Main Shop</a>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
