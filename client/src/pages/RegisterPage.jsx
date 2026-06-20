import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useRegisterMutation, useSendRegisterOtpMutation } from '../redux/slices/usersApiSlice';
import { setCredentials } from '../redux/slices/authSlice';
import { toast } from 'react-toastify';
import { FaExclamationCircle } from 'react-icons/fa';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [errors, setErrors] = useState({});
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [sendRegisterOtp, { isLoading: isSendingOtp }] = useSendRegisterOtpMutation();
  const [register, { isLoading: isRegistering }] = useRegisterMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get('redirect') || '/';

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, userInfo]);

  const validateForm = () => {
    const newErrors = {};

    // Name check
    if (!name || name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
      newErrors.name = 'Name can only contain letters and spaces';
    }

    // Email check
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone check
    if (!phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }

    // Password check
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    // Confirm password check
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const requestOtpHandler = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix validation errors');
      return;
    }

    try {
      const res = await sendRegisterOtp({ email, phone }).unwrap();
      toast.success(res.message || 'OTP Sent!');
      setOtpSent(true);
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const registerHandler = async (e) => {
    e.preventDefault();

    if (!otp || !/^\d{6}$/.test(otp)) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }

    try {
      const res = await register({ name, email, phone, password, otp }).unwrap();
      dispatch(setCredentials({ ...res }));
      toast.success('Registration successful');
      navigate(redirect);
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const directRegisterHandler = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix validation errors');
      return;
    }

    try {
      const res = await register({ name, email, phone, password }).unwrap();
      dispatch(setCredentials({ ...res }));
      toast.success('Registration successful');
      navigate(redirect);
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] my-8">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-3xl font-bold mb-6 text-center text-primary-dark">Create Account</h2>
        
        {!otpSent ? (
          <form onSubmit={requestOtpHandler} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.name ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'}`}
                placeholder="Enter name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors({ ...errors, name: null });
                }}
                required
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1.5 font-semibold bg-red-50 border border-red-200 px-3 py-1.5 rounded-md shadow-sm">
                  <FaExclamationCircle className="flex-shrink-0 text-red-500 text-sm" />
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'}`}
                placeholder="Enter email"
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="text"
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'}`}
                placeholder="Enter phone number"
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
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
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
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <input
                type="password"
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.confirmPassword ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'}`}
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: null });
                }}
                required
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1.5 font-semibold bg-red-50 border border-red-200 px-3 py-1.5 rounded-md shadow-sm">
                  <FaExclamationCircle className="flex-shrink-0 text-red-500 text-sm" />
                  {errors.confirmPassword}
                </p>
              )}
            </div>
            <div className="flex gap-4 mt-6">
              <button
                type="button"
                onClick={directRegisterHandler}
                disabled={isRegistering}
                className="w-1/2 bg-secondary text-white py-3 rounded-md font-semibold hover:bg-orange-600 transition-colors disabled:bg-gray-400 shadow"
              >
                {isRegistering ? 'Registering...' : 'Register Directly'}
              </button>
              <button
                type="submit"
                disabled={isSendingOtp}
                className="w-1/2 bg-primary text-white py-3 rounded-md font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-400 shadow"
              >
                {isSendingOtp ? 'Sending...' : 'Verify via OTP'}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={registerHandler} className="space-y-6" noValidate>
            <div className="text-sm text-green-600 bg-green-50 p-3 rounded text-center mb-4 border border-green-200">
              Registration OTP sent to Mobile: {phone} & Email: {email} (Check Server Terminal / Email Inbox)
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
              disabled={isRegistering}
              className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-primary-dark transition-colors disabled:bg-gray-400"
            >
              {isRegistering ? 'Creating Account...' : 'Verify & Create Account'}
            </button>
            <button
              type="button"
              onClick={() => setOtpSent(false)}
              className="w-full text-sm text-gray-500 hover:text-gray-700 mt-2 text-center underline"
            >
              Go Back
            </button>
          </form>
        )}

        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to={redirect ? `/login?redirect=${redirect}` : '/login'} className="text-secondary hover:underline font-semibold">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
