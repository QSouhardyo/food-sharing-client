import { useContext } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../providers/AuthProvider";

const Header = () => {
    const { user, logOut } = useContext(AuthContext);

    const handleLogout = () => {
        logOut()
            // .then(() => console.log("Logged out"))
            .catch(err => {
                // console.error(err)
            });
    };

    const navLinks = (
        <>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/available-foods">Available Foods</NavLink></li>
            {user && (
                <>
                    <li><NavLink to="/add-food">Add Food</NavLink></li>
                    <li><NavLink to="/manage-my-foods">Manage My Foods</NavLink></li>
                    <li><NavLink to="/my-food-request">My Food Request</NavLink></li>
                </>
            )}
        </>
    );

    return (
        <div className="shadow-sm bg-base-100">
            {user && (
                <div className="bg-black text-white text-center py-2 text-sm">
                    Welcome Mr. {user.displayName} ❤️‍🔥. Now You Can Share & Request Foods 🍉
                </div>
            )}
            <div className="navbar w-11/12 mx-auto">
                {/* Start (Logo + Mobile Menu) */}
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>
                        <ul tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                            {navLinks}
                            {user ? (
                                <li>
                                    <button onClick={handleLogout} className="text-red-500">Logout</button>
                                </li>
                            ) : (
                                <>
                                    <li><NavLink to="/login">Login</NavLink></li>
                                    <li><NavLink to="/registration">Signup</NavLink></li>
                                </>
                            )}
                        </ul>
                    </div>
                    <Link to="/" className="btn btn-ghost normal-case text-xl">🍱 FoodShare</Link>
                </div>

                {/* Center (Desktop Nav Links) */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-2">
                        {navLinks}
                    </ul>
                </div>

                {/* End (User Info or Auth Links) */}
                <div className="navbar-end gap-2">
                    {user ? (
                        <div className="flex items-center gap-2">
                            {user.photoURL && (
                                <img src={user.photoURL} alt="User" className="w-8 h-8 rounded-full border" />
                            )}
                            <button onClick={handleLogout} className="btn hidden md:block btn-sm btn-outline btn-error">Logout</button>
                        </div>
                    ) : (
                        <>
                            <NavLink to="/login" className="btn hidden  md:flex btn-sm btn-outline">Login</NavLink>
                            <NavLink to="/registration" className="btn btn-sm hidden  md:flex btn-primary text-white">Signup</NavLink>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Header;
