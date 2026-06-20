import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { saveShippingAddress } from '../redux/slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';

const ShippingPage = () => {
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const [address, setAddress] = useState(shippingAddress?.address || '');
  const [city, setCity] = useState(shippingAddress?.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
  const [country, setCountry] = useState(shippingAddress?.country || '');
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    if (!address.trim()) {
      newErrors.address = 'Address cannot be empty';
    }
    if (!city.trim()) {
      newErrors.city = 'City cannot be empty';
    }
    if (!postalCode.trim()) {
      newErrors.postalCode = 'Postal code is required';
    } else if (!/^\d{6}$/.test(postalCode.trim())) {
      newErrors.postalCode = 'Postal code must be exactly 6 digits';
    }
    if (!country.trim()) {
      newErrors.country = 'Country cannot be empty';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    dispatch(saveShippingAddress({ 
      address: address.trim(), 
      city: city.trim(), 
      postalCode: postalCode.trim(), 
      country: country.trim() 
    }));
    navigate('/payment');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <CheckoutSteps step1 step2 />
      
      <div className="bg-white rounded-xl shadow-md p-8 mt-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Shipping Address</h2>
        
        <form onSubmit={submitHandler} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input
              type="text"
              className={`w-full p-3 border rounded-lg focus:ring-2 ${errors.address ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'}`}
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                if (errors.address) setErrors({ ...errors, address: null });
              }}
              required
              placeholder="Enter street address"
            />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input
                type="text"
                className={`w-full p-3 border rounded-lg focus:ring-2 ${errors.city ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'}`}
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  if (errors.city) setErrors({ ...errors, city: null });
                }}
                required
                placeholder="Enter city"
              />
              {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
              <input
                type="text"
                className={`w-full p-3 border rounded-lg focus:ring-2 ${errors.postalCode ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'}`}
                value={postalCode}
                onChange={(e) => {
                  setPostalCode(e.target.value);
                  if (errors.postalCode) setErrors({ ...errors, postalCode: null });
                }}
                required
                placeholder="Enter postal code"
              />
              {errors.postalCode && <p className="text-red-500 text-xs mt-1">{errors.postalCode}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
            <input
              type="text"
              className={`w-full p-3 border rounded-lg focus:ring-2 ${errors.country ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'}`}
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                if (errors.country) setErrors({ ...errors, country: null });
              }}
              required
              placeholder="Enter country"
            />
            {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white font-bold py-4 rounded-lg shadow-lg hover:bg-green-700 transition-colors mt-8"
          >
            Continue to Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default ShippingPage;
