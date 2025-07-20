import { useContext } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../providers/AuthProvider";

const Header = () => {
    const { user, logOut } = useContext(AuthContext);

    const handleLogout = () => {
        logOut().catch((err) => console.error(err));
    };

    const navLinks = (
        <>
            <li><NavLink to="/" className="hover:text-emerald-400">Home</NavLink></li>
            <li><NavLink to="/available-foods" className="hover:text-emerald-400">Available Foods</NavLink></li>
            {user && (
                <>
                    <li><NavLink to="/add-food" className="hover:text-emerald-400">Add Food</NavLink></li>
                    <li><NavLink to="/manage-my-foods" className="hover:text-emerald-400">Manage My Foods</NavLink></li>
                    <li><NavLink to="/my-food-request" className="hover:text-emerald-400">My Food Request</NavLink></li>
                </>
            )}
        </>
    );

    return (
        <header className="sticky mb-5 top-0 z-50 shadow-md bg-gradient-to-r from-white via-emerald-50 to-white">
            <div className="navbar w-11/12 mx-auto">
                {/* Navbar Start */}
                <div className="navbar-start">
                    <div className="dropdown">
                        <label tabIndex={0} className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </label>
                        <ul tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-200 rounded-box w-52 space-y-1">
                            {navLinks}
                            {user ? (
                                <li><button onClick={handleLogout} className="text-red-500 hover:underline">Logout</button></li>
                            ) : (
                                <>
                                    <li><NavLink to="/login">Login</NavLink></li>
                                    <li><NavLink to="/registration">Signup</NavLink></li>
                                </>
                            )}
                        </ul>
                    </div>
                    <Link to="/" className="btn btn-ghost text-xl font-bold text-emerald-600 hover:text-emerald-500 transition">
                        🍱 FoodShare
                    </Link>
                </div>

                {/* Navbar Center */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-2 font-medium">
                        {navLinks}
                    </ul>
                </div>

                {/* Navbar End */}
                <div className="navbar-end gap-3">
                    {user ? (
                        <div className="flex items-center gap-3">
                            {user.photoURL && (
                                <div className="tooltip tooltip-left" data-tip={user.displayName}>
                                    <img src={user.photoURL} alt="User Avatar"
                                        className="w-9 h-9 rounded-full ring ring-emerald-400 ring-offset-2 shadow" />
                                </div>
                            )}
                            <button
                                onClick={handleLogout}
                                className="btn btn-sm btn-error btn-outline hidden md:block"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            <NavLink to="/login" className="btn btn-sm btn-outline hidden md:inline-flex">
                                Login
                            </NavLink>
                            <NavLink to="/registration" className="btn btn-sm btn-emerald-500 bg-emerald-500 text-white hidden md:inline-flex hover:bg-emerald-600">
                                Signup
                            </NavLink>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
