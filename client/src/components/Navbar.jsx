import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const auth = JSON.parse(localStorage.getItem("auth") || "null");

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  return (
    <header className="border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to={auth ? "/dashboard" : "/"} className="text-lg font-semibold text-brand-700">
          Rapid Crisis Response
        </Link>

        <nav className="flex items-center gap-3 text-sm">
          {auth ? (
            <>
              <Link to="/dashboard" className="rounded-md px-3 py-2 text-stone-700 hover:bg-stone-100">
                Dashboard
              </Link>
              <Link to="/incidents" className="rounded-md px-3 py-2 text-stone-700 hover:bg-stone-100">
                Incidents
              </Link>
              <Link
                to="/incidents/create"
                className="rounded-md bg-brand-600 px-3 py-2 font-medium text-white hover:bg-brand-700"
              >
                Report Crisis
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-md border border-stone-300 px-3 py-2 text-stone-700 hover:bg-stone-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/" className="rounded-md px-3 py-2 text-stone-700 hover:bg-stone-100">
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-brand-600 px-3 py-2 font-medium text-white hover:bg-brand-700"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
