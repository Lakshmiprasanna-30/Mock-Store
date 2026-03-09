import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/action";

const CheckoutPage = () => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Calculate total price and format to 2 decimal places
  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0).toFixed(2);

  const handleComplete = () => {
    alert("Done! Your order has been placed successfully.");
    dispatch(clearCart());
    navigate('/');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg bg-white shadow-md text-center">
        <h2 className="text-2xl font-bold mb-4">Checkout Summary</h2>
        <p className="text-gray-600 mb-6">Your cart is empty.</p>
        <button onClick={() => navigate('/')} className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg bg-white shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center border-b pb-4">Checkout Summary</h2>
      
      {/* Order Items List */}
      <div className="mb-6 flex flex-col gap-4">
        {cart.map(item => (
          <div key={item.id} className="flex justify-between items-center text-gray-700">
            
            {/* Image and Title grouped together */}
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-white border p-1 rounded flex items-center justify-center shrink-0">
                  <img src={item.thumbnail} alt={item.title} className="max-h-full max-w-full object-contain" />
               </div>
               <div className="flex flex-col max-w-45 sm:max-w-55">
                 <span className="font-medium text-sm truncate">{item.title}</span>
                 <span className="text-xs text-gray-500">Qty: {item.qty}</span>
               </div>
            </div>
            
            {/* Item subtotal */}
            <span className="font-semibold">₹{(item.price * item.qty).toFixed(2)}</span>
          </div>
        ))}
      </div>

      {/* Total and Pay Button */}
      <div className="border-t pt-4">
        <div className="flex justify-between text-xl font-bold mb-6 text-gray-800">
          <span>Total:</span>
          <span>₹{total}</span>
        </div>
        <button onClick={handleComplete} className="bg-green-600 text-white p-3 rounded w-full font-bold hover:bg-green-700 transition">
          Confirm & Pay
        </button>
      </div>
    </div>
  );
};
export default CheckoutPage;