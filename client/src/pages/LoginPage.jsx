import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useLoginMutation, useRequestOtpMutation, useVerifyOtpMutation } from '../redux/slices/usersApiSlice';
import { setCredentials } from '../redux/slices/authSlice';
import { toast } from 'react-toastify';
import { FaEnvelope, FaMobileAlt, FaExclamationCircle } from 'react-icons/fa';

const LoginPage = () => {
  const [loginMode, setLoginMode] = useState('email'); // 'email' or 'mobile'
  
  // Email state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Mobile state
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [login, { isLoading: isEmailLoading }] = useLoginMutation();
  const [requestOtp, { isLoading: isRequestingOtp }] = useRequestOtpMutation();
  const [verifyOtp, { isLoading: isVerifyingOtp }] = useVerifyOtpMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get('redirect') || '/';

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, userInfo]);

  const submitEmailHandler = async (e) => {
    e.preventDefault();
    
    const newErrors = {};
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    const phoneRegex = /^\d{10}$/;

    const isEmail = emailRegex.test(email);
    const isPhone = phoneRegex.test(email);

    if (!email) {
      newErrors.email = 'Email or Mobile number is required';
    } else if (!isEmail && !isPhone) {
      newErrors.email = 'Enter a valid email or 10-digit mobile number';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix validation errors');
      return;
    }

    try {
      const res = await login({ email, password }).unwrap();
      dispatch(setCredentials({ ...res }));
      toast.success('Logged in successfully');
      navigate(redirect);
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const requestOtpHandler = async (e) => {
    e.preventDefault();

    const newErrors = {};
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    const phoneRegex = /^\d{10}$/;

    const isEmail = emailRegex.test(phone);
    const isPhone = phoneRegex.test(phone);

    if (!phone) {
      newErrors.phone = 'Email or Mobile number is required';
    } else if (!isEmail && !isPhone) {
      newErrors.phone = 'Enter a valid email or 10-digit mobile number';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix validation errors');
      return;
    }

    try {
      const res = await requestOtp({ phone }).unwrap();
      toast.success(res.message || 'OTP Sent!');
      setOtpSent(true);
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const verifyOtpHandler = async (e) => {
    e.preventDefault();
    if (!otp || !/^\d{6}$/.test(otp)) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }
    try {
      const res = await verifyOtp({ phone, otp }).unwrap();
      dispatch(setCredentials({ ...res }));
      toast.success('Logged in successfully via OTP');
      navigate(redirect);
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh]">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-3xl font-bold mb-6 text-center text-primary-dark">Sign In</h2>
        
        <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
          <button 
            type="button"
            className={`flex-1 py-2 font-semibold flex items-center justify-center gap-2 rounded-md transition-all ${loginMode === 'email' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setLoginMode('email')}
          >
            <FaEnvelope /> Password Login
          </button>
          <button 
            type="button"
            className={`flex-1 py-2 font-semibold flex items-center justify-center gap-2 rounded-md transition-all ${loginMode === 'mobile' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setLoginMode('mobile')}
          >
            <FaMobileAlt /> Email / Mobile OTP
          </button>
        </div>

        {loginMode === 'email' ? (
          <form onSubmit={submitEmailHandler} className="space-y-6" noValidate>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email or Mobile Number</label>
              <input
                type="text"
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'}`}
                placeholder="Enter email or mobile number"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: null });
                }}
                required
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1.5 font-semibold bg-red-50 border border-red-200 px-3 py-1.5 rounded-md shadow-sm">
                  <FaExclamationCircle className="flex-shrink-0 text-red-500 text-sm" />
                  {errors.email}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.password ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'}`}
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: null });
                }}
                required
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1.5 font-semibold bg-red-50 border border-red-200 px-3 py-1.5 rounded-md shadow-sm">
                  <FaExclamationCircle className="flex-shrink-0 text-red-500 text-sm" />
                  {errors.password}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={isEmailLoading}
              className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-primary-dark transition-colors disabled:bg-gray-400"
            >
              {isEmailLoading ? 'Signing In...' : 'Sign In with Password'}
            </button>
          </form>
        ) : (
          <div>
            {!otpSent ? (
              <form onSubmit={requestOtpHandler} className="space-y-6" noValidate>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email or Mobile Number</label>
                  <input
                    type="text"
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'}`}
                    placeholder="Enter registered email or mobile number"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors({ ...errors, phone: null });
                    }}
                    required
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1.5 font-semibold bg-red-50 border border-red-200 px-3 py-1.5 rounded-md shadow-sm">
                      <FaExclamationCircle className="flex-shrink-0 text-red-500 text-sm" />
                      {errors.phone}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={isRequestingOtp}
                  className="w-full bg-secondary text-white py-3 rounded-md font-semibold hover:bg-orange-600 transition-colors disabled:bg-gray-400"
                >
                  {isRequestingOtp ? 'Sending...' : 'Request OTP'}
                </button>
              </form>
            ) : (
              <form onSubmit={verifyOtpHandler} className="space-y-6" noValidate>
                <div className="text-sm text-green-600 bg-green-50 p-3 rounded text-center mb-4 border border-green-200">
                  OTP sent to {phone.includes('@') ? 'Email' : 'Mobile'}: {phone} (Check {phone.includes('@') ? 'Email Inbox' : 'Server Terminal'})
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Enter 6-Digit OTP</label>
                  <input
                    type="text"
                    maxLength="6"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary tracking-widest text-center text-xl font-bold"
                    placeholder="------"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isVerifyingOtp}
                  className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-primary-dark transition-colors disabled:bg-gray-400"
                >
                  {isVerifyingOtp ? 'Verifying...' : 'Verify & Login'}
                </button>
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="w-full text-sm text-gray-500 hover:text-gray-700 mt-2 text-center underline"
                >
                  Change Email or Mobile Number
                </button>
              </form>
            )}
          </div>
        )}
        
        <div className="mt-6 text-center text-sm text-gray-600">
          New Customer?{' '}
          <Link to={redirect ? `/register?redirect=${redirect}` : '/register'} className="text-secondary hover:underline font-semibold">
            Register Here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
