import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login, signup } from "../redux/action";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. Get existing users from localStorage (or default to empty array)
    const storedUsers = JSON.parse(localStorage.getItem('mock_users')) || [];

    if (isLogin) {
      // --- LOGIN LOGIC ---
      // Find a user that matches both email and password
      const user = storedUsers.find(u => u.email === email && u.password === password);
      
      if (user) {
        // Success: Dispatch to Redux and redirect
        dispatch(login({ name: user.name, email: user.email }));
        navigate('/');
      } else {
        // Fail: Show error alert
        alert("Invalid email or password. If you are a new user, please Sign Up first.");
      }

    } else {
      // --- SIGN UP LOGIC ---
      // Check if the email is already registered
      const userExists = storedUsers.some(u => u.email === email);
      
      if (userExists) {
        alert("An account with this email already exists. Please switch to Login.");
        return; // Stop the function here
      }

      // Create new user object
      const newUser = { name: name || 'User', email, password };
      
      // Save updated array back to localStorage
      localStorage.setItem('mock_users', JSON.stringify([...storedUsers, newUser]));
      
      // Auto-login: Dispatch to Redux and redirect
      dispatch(signup({ name: newUser.name, email: newUser.email }));
      navigate('/');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 border rounded-lg bg-white shadow-md">
      <h2 className="text-3xl mb-6 font-bold text-gray-800 text-center">
        {isLogin ? 'Welcome Back' : 'Create Account'}
      </h2>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {!isLogin && (
          <input 
            type="text" 
            placeholder="Full Name" 
            required 
            value={name}
            onChange={e => setName(e.target.value)} 
            className="border-2 border-gray-200 p-3 rounded focus:outline-none focus:border-blue-500" 
          />
        )}
        <input 
          type="email" 
          placeholder="Email Address" 
          required 
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="border-2 border-gray-200 p-3 rounded focus:outline-none focus:border-blue-500" 
        />
        <input 
          type="password" 
          placeholder="Password" 
          required 
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="border-2 border-gray-200 p-3 rounded focus:outline-none focus:border-blue-500" 
        />
        <button type="submit" className="bg-blue-600 text-white font-bold p-3 rounded hover:bg-blue-700 transition mt-2">
          {isLogin ? 'Sign In' : 'Sign Up'}
        </button>
      </form>
      
      <div className="text-center mt-6 border-t pt-4">
        <button onClick={() => setIsLogin(!isLogin)} className="text-blue-500 font-semibold hover:underline">
          {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Login'}
        </button>
      </div>
    </div>
  );
};
export default AuthPage;