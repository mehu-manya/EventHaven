import React from 'react';
import { Link } from 'react-router-dom';
import { FaTicketAlt, FaArrowUp } from 'react-icons/fa';

const Footer = () => (
    <footer className="mt-auto border-t border-gray-200 bg-white">
        <div className="container mx-auto grid gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
            <div>
                <Link to="/" className="inline-flex items-center gap-2 text-xl font-extrabold text-gray-900 transition hover:text-indigo-600">
                    <FaTicketAlt className="text-indigo-600" /> EventHaven
                </Link>
                <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">Discover, book, and host memorable events in your city.</p>
            </div>
            <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900">Explore</h2>
                <Link to="/" className="mt-3 inline-block text-sm text-gray-500 transition hover:translate-x-1 hover:text-indigo-600">Browse events</Link>
            </div>
            <div className="md:text-right">
                <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700">
                    Back to top <FaArrowUp className="text-xs" />
                </a>
            </div>
        </div>
        <div className="border-t border-gray-100 py-4 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} EventHaven. All rights reserved.
        </div>
    </footer>
);

export default Footer;
