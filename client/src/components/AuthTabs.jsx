import { Link, useLocation } from "react-router-dom";

function AuthTabs() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/";
  const isRegisterPage = location.pathname === "/register";

  const baseClasses =
    "rounded-md px-4 py-2 text-sm font-medium transition";

  return (
    <div className="inline-flex rounded-lg border border-stone-200 bg-stone-100 p-1">
      <Link
        to="/"
        className={`${baseClasses} ${
          isLoginPage ? "bg-white text-stone-900 shadow-sm" : "text-stone-600 hover:text-stone-900"
        }`}
      >
        Login
      </Link>
      <Link
        to="/register"
        className={`${baseClasses} ${
          isRegisterPage ? "bg-white text-stone-900 shadow-sm" : "text-stone-600 hover:text-stone-900"
        }`}
      >
        Register
      </Link>
    </div>
  );
}

export default AuthTabs;
