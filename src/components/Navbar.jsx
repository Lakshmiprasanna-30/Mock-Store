import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../redux/action";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const user = useSelector(state => state.auth.user);
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/auth');
  };

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <Link to="/" className="text-xl font-bold">MockShop</Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/cart" className="hover:text-gray-300">Cart ({cartItems.reduce((acc, item) => acc + item.qty, 0)})</Link>
          {user ? (
            <>
              {/* Changed from span to Link */}
              <Link to="/profile" className="text-gray-400 hover:text-white transition font-medium">
                Hi, {user.name}
              </Link>
              <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition">Logout</button>
            </>
          ) : (
             <Link to="/auth" className="bg-blue-500 px-3 py-1 rounded hover:bg-blue-600 transition">Login</Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>☰</button>
      </div>

      {/* Mobile Accordion Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4 bg-gray-700 p-4 rounded">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/cart" onClick={() => setIsOpen(false)}>Cart ({cartItems.length})</Link>
          {user ? (
            <>
               {/* Added Profile Link for mobile */}
               <Link to="/profile" onClick={() => setIsOpen(false)} className="text-blue-400">My Profile</Link>
               <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-left text-red-400">Logout</button>
            </>
          ) : (
            <Link to="/auth" onClick={() => setIsOpen(false)}>Login/Sign Up</Link>
          )}
        </div>
      )}
    </nav>
  );
};
export default Navbar;