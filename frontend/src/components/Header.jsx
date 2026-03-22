
import { Link } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import { logout ,reset} from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";



const Header = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const Navigate = useNavigate();

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset());
    Navigate("/");
  }

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          MyApp
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            to="/"
            className="text-gray-700 font-medium hover:text-blue-600 transition"
          >
            Home
          </Link>
          {user ? (
            <>
              <button             
               onClick={onLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Logout
              </button>   
              </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-700 font-medium hover:text-blue-600 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;