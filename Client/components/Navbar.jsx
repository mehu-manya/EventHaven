import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaTicketAlt, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        navigate('/login');
    };

    const linkStyle = (path) => `rounded-lg px-3 py-2 text-sm font-semibold transition ${location.pathname === path ? 'bg-white/10 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`;

    return (
        <header className="sticky top-0 z-40 border-b border-white/10 bg-gray-950/95 text-white shadow-lg backdrop-blur-lg">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
                <div className="flex h-16 items-center justify-between">
                    <Link to="/" onClick={() => setMenuOpen(false)} className="group inline-flex items-center gap-2 text-xl font-black tracking-tight transition hover:text-indigo-200">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500 text-white shadow-md shadow-indigo-950/40 transition group-hover:rotate-[-8deg] group-hover:scale-105"><FaTicketAlt /></span>
                        EventHaven
                    </Link>

                    <button type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-200 transition hover:bg-white/10 md:hidden">
                        {menuOpen ? <FaTimes /> : <FaBars />}
                    </button>

                    <div className="hidden items-center gap-2 md:flex">
                        <Link to="/" className={linkStyle('/')}>Events</Link>
                        {user ? (
                            <>
                                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className={linkStyle(user.role === 'admin' ? '/admin' : '/dashboard')}>Dashboard</Link>
                                <span className="ml-2 border-l border-white/15 pl-4 text-sm text-gray-300">Hi, <span className="font-semibold text-white">{user.name?.split(' ')[0]}</span></span>
                                <button onClick={handleLogout} className="ml-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-gray-900 transition hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/40">Log out</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className={linkStyle('/login')}>Log in</Link>
                                <Link to="/register" className="ml-1 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-bold text-white shadow-md shadow-indigo-950/30 transition hover:-translate-y-0.5 hover:bg-indigo-400">Create account</Link>
                            </>
                        )}
                    </div>
                </div>

                {menuOpen && <div className="animate-[fadeIn_.15s_ease-out] border-t border-white/10 pb-4 pt-3 md:hidden">
                    <div className="flex flex-col gap-1">
                        <Link to="/" onClick={() => setMenuOpen(false)} className={linkStyle('/')}>Events</Link>
                        {user ? <>
                            <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setMenuOpen(false)} className={linkStyle(user.role === 'admin' ? '/admin' : '/dashboard')}>Dashboard</Link>
                            <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-3">
                                <span className="text-sm text-gray-300">Signed in as <strong className="text-white">{user.name}</strong></span>
                                <button onClick={handleLogout} className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-gray-900 transition hover:bg-indigo-100">Log out</button>
                            </div>
                        </> : <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                            <Link to="/login" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-center text-sm font-semibold text-gray-200 transition hover:bg-white/10">Log in</Link>
                            <Link to="/register" onClick={() => setMenuOpen(false)} className="rounded-lg bg-indigo-500 px-3 py-2 text-center text-sm font-bold text-white transition hover:bg-indigo-400">Create account</Link>
                        </div>}
                    </div>
                </div>}
            </nav>
        </header>
    );
};

export default Navbar;
