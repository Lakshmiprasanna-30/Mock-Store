import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { setProducts } from "../redux/action";

const HomePage = () => {
  const user = useSelector(state => state.auth.user);
  const products = useSelector(state => state.products.items);
  const dispatch = useDispatch();
  
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(''); // <-- 1. Add Search State

 // Fetch API Data from DummyJSON
  useEffect(() => {
    if (products.length === 0) {
      fetch('https://dummyjson.com/products?limit=100')
        .then(res => res.json())
        .then(data => {
          
          // Transform the data BEFORE sending it to Redux!
          const productsInINR = data.products.map(product => ({
            ...product,
            price: product.price * 83 // Convert USD to INR immediately
          }));

          dispatch(setProducts(productsInINR)); 
          setLoading(false);
        })
        .catch(err => console.error("Failed to fetch products:", err));
    } else {
      setLoading(false);
    }
  }, [dispatch, products.length]);

  if (!user) return <div className="text-center mt-10 text-lg">Please <Link to="/auth" className="text-blue-500 underline">Login</Link> to view products.</div>;
  if (loading) return <div className="text-center mt-20 text-2xl font-bold">Loading amazing products...</div>;

  // <-- 2. Filter logic: Filter products based on the search term
  const filteredProducts = products.filter(product => 
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-4">
      {/* Banner */}
      <div className="bg-yellow-300 p-8 text-center rounded-lg mb-8 font-bold text-2xl shadow-sm text-gray-800">
        🎉 Huge Sale! Up to 50% Off!
      </div>
      
      {/* <-- 3. Search Bar UI --> */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold">All Products</h2>
        <div className="w-full md:w-1/3">
          <input 
            type="text" 
            placeholder="Search for products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:border-blue-500 transition"
          />
        </div>
      </div>

      {/* Show message if no products match the search */}
      {filteredProducts.length === 0 && (
        <div className="text-center text-gray-500 mt-10 text-lg">
          No products found matching "{searchTerm}"
        </div>
      )}

      {/* Render the filtered products instead of all products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <Link to={`/product/${product.id}`} key={product.id} className="border p-4 rounded-lg bg-white shadow hover:shadow-lg transition flex flex-col">
            <div className="h-48 w-full mb-4 bg-white flex items-center justify-center overflow-hidden rounded">
              <img src={product.thumbnail} alt={product.title} className="max-h-full object-contain" />
            </div>
            <h3 className="font-bold text-md line-clamp-2 flex grow">{product.title}</h3>
            <p className="text-gray-500 text-sm capitalize">{product.category}</p>
            <p className="text-blue-600 font-bold mt-2 text-xl">₹{product.price.toFixed(2)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};
export default HomePage;