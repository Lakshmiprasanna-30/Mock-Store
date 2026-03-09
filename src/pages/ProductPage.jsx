import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { addToCart } from "../redux/action";

const ProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Pull products from Redux instead of Mock Data
  const products = useSelector(state => state.products.items);
  // The API returns IDs as numbers, but the URL param is a string
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <div className="text-center mt-10">Product not found. Try returning to the Home page.</div>;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    alert(`${product.title} added to cart!`);
  };

  const handleBuyNow = () => {
    dispatch(addToCart(product));
    navigate('/checkout');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10 border rounded-lg bg-white shadow-md flex flex-col md:flex-row gap-8">
      {/* Product Image */}
      <div className="md:w-1/2 flex justify-center bg-white p-4 rounded border">
        <img src={product.thumbnail} alt={product.title} className="max-h-96 object-contain" />
      </div>
      
      {/* Product Details */}
      <div className="md:w-1/2 flex flex-col justify-center">
        <h2 className="text-3xl font-bold mb-2">{product.title}</h2>
        <p className="text-gray-500 mb-4 capitalize">Category: {product.category}</p>
        <p className="text-gray-700 mb-6">{product.description}</p>
        <p className="text-3xl font-bold text-green-600 mb-6">₹{product.price}</p>
        
        <div className="flex gap-4 mt-auto">
          <button onClick={handleAddToCart} className="flex-1 bg-gray-100 border-gray-300 border p-3 rounded font-semibold hover:bg-gray-200 text-black">
            Add to Cart
          </button>
          <button onClick={handleBuyNow} className="flex-1 bg-blue-600 text-white p-3 rounded font-semibold hover:bg-blue-700">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};
export default ProductPage;