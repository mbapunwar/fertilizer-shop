import { Link } from 'react-router-dom';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
  return (
    <div className="flex justify-center mb-8">
      <div className="flex items-center w-full max-w-3xl">
        {/* Step 1: Login */}
        <div className="flex flex-col items-center flex-1">
          {step1 ? (
            <Link to="/login" className="text-primary font-bold">Sign In</Link>
          ) : (
            <span className="text-gray-400 font-medium">Sign In</span>
          )}
        </div>
        
        <div className={`flex-1 h-1 ${step2 ? 'bg-primary' : 'bg-gray-200'} mx-2 rounded`}></div>

        {/* Step 2: Shipping */}
        <div className="flex flex-col items-center flex-1">
          {step2 ? (
            <Link to="/shipping" className="text-primary font-bold">Shipping</Link>
          ) : (
            <span className="text-gray-400 font-medium">Shipping</span>
          )}
        </div>

        <div className={`flex-1 h-1 ${step3 ? 'bg-primary' : 'bg-gray-200'} mx-2 rounded`}></div>

        {/* Step 3: Payment */}
        <div className="flex flex-col items-center flex-1">
          {step3 ? (
            <Link to="/payment" className="text-primary font-bold">Payment</Link>
          ) : (
            <span className="text-gray-400 font-medium">Payment</span>
          )}
        </div>

        <div className={`flex-1 h-1 ${step4 ? 'bg-primary' : 'bg-gray-200'} mx-2 rounded`}></div>

        {/* Step 4: Place Order */}
        <div className="flex flex-col items-center flex-1">
          {step4 ? (
            <Link to="/placeorder" className="text-primary font-bold">Place Order</Link>
          ) : (
            <span className="text-gray-400 font-medium">Place Order</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutSteps;
