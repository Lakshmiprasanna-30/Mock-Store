import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Calculate total price and format to 2 decimal places
  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0).toFixed(2);

  return (
    <div className="max-w-4xl mx-auto p-4 mt-6">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>
      {cart.length === 0 ? <p className="text-gray-500">Your cart is empty.</p> : (
        <div className="flex flex-col gap-4">
          {cart.map(item => (
            <div key={item.id} className="flex flex-col sm:flex-row items-center border p-4 rounded bg-white shadow-sm gap-4 sm:gap-6">
              
              {/* Product Image Thumbnail */}
              <div className="w-20 h-20 shrink-0 bg-white p-1 rounded border flex items-center justify-center">
                <img src={item.thumbnail} alt={item.title} className="max-h-full max-w-full object-contain" />
              </div>

              {/* Product Details */}
              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-bold text-lg line-clamp-1">{item.title}</h3>
                <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                <p className="text-blue-600 font-bold mt-1">${item.price.toFixed(2)}</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-4">
                <button onClick={() => dispatch(updateQty(item.id, item.qty - 1))} className="w-8 h-8 bg-gray-200 rounded font-bold hover:bg-gray-300">-</button>
                <span className="font-semibold w-4 text-center">{item.qty}</span>
                <button onClick={() => dispatch(updateQty(item.id, item.qty + 1))} className="w-8 h-8 bg-gray-200 rounded font-bold hover:bg-gray-300">+</button>
                <button onClick={() => dispatch(removeItem(item.id))} className="text-red-500 ml-4 text-sm font-semibold hover:underline">Remove</button>
              </div>
            </div>
          ))}
          <div className="text-right text-2xl font-bold mt-4 border-t pt-4 text-gray-800">
            Total: ₹{total}
          </div>
          <button onClick={() => navigate('/checkout')} className="bg-green-600 text-white p-3 rounded w-full sm:w-auto self-end font-bold hover:bg-green-700 mt-4">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};
export default CartPage;