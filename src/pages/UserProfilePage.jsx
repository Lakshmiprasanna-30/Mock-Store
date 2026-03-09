const UserProfilePage = () => {
  const user = useSelector(state => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redirect if not logged in
  if (!user) {
    return <div className="text-center mt-10">Please <Link to="/auth" className="text-blue-500 underline">Login</Link> to view your profile.</div>;
  }

  const handleLogout = () => {
    dispatch(logout());
    navigate('/auth');
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 border rounded-lg bg-white shadow-md text-center">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">My Profile</h2>
      
      {/* Dummy Skeleton Avatar (SVG) */}
      <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden border-2 border-gray-300">
        <svg className="w-16 h-16 text-gray-400 mt-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
        </svg>
      </div>
      
      {/* User Details */}
      <h3 className="text-2xl font-bold capitalize">{user.name}</h3>
      <p className="text-gray-500 mb-8">{user.email}</p>
      
      {/* Logout Button inside Profile */}
      <button 
        onClick={handleLogout} 
        className="bg-red-500 text-white font-bold py-2 px-6 rounded hover:bg-red-600 transition w-full"
      >
        Sign Out
      </button>
    </div>
  );
};
export default UserProfilePage;