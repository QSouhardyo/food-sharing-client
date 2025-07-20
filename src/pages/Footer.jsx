import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 mt-10 text-gray-300 py-10">
            <div className="max-w-7xl mx-auto  px-6 md:px-12 flex flex-col md:flex-row justify-between items-center md:items-start space-y-8 md:space-y-0">

                {/* Logo and Description */}
                <div className="md:w-1/3 text-center md:text-left">
                    <h1 className="text-2xl font-bold text-green-400 mb-3">FoodShare</h1>
                    <p className="text-gray-400">
                        Sharing food, spreading love. Join our community to reduce waste and help those in need.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="md:w-1/3 grid grid-cols-2 gap-6 text-center md:text-left">
                    <div>
                        <h3 className="font-semibold mb-3 text-white">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><a href="/" className="hover:text-green-400 transition">Home</a></li>
                            <li><a href="/available-foods" className="hover:text-green-400 transition">Available Foods</a></li>
                            <li><a href="/add-food" className="hover:text-green-400 transition">Add Food</a></li>
                            <li><a href="/my-foods" className="hover:text-green-400 transition">Manage My Foods</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-3 text-white">Support</h3>
                        <ul className="space-y-2">
                            <li><a href="/contact" className="hover:text-green-400 transition">Contact Us</a></li>
                            <li><a href="/faq" className="hover:text-green-400 transition">FAQ</a></li>
                            <li><a href="/terms" className="hover:text-green-400 transition">Terms & Conditions</a></li>
                            <li><a href="/privacy" className="hover:text-green-400 transition">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>

                {/* Social & Contact */}
                <div className="md:w-1/3 text-center md:text-left">
                    <h3 className="font-semibold mb-3 text-white">Get in Touch</h3>
                    <p>Email: <a href="mailto:support@foodshare.com" className="text-green-400 hover:underline">support@foodshare.com</a></p>
                    <p className="mt-2">Phone: <a href="tel:+1234567890" className="text-green-400 hover:underline">+1 234 567 890</a></p>
                    <div className="mt-4 flex justify-center md:justify-start space-x-4 text-gray-400">
                        <a href="https://facebook.com" aria-label="Facebook" className="hover:text-green-400 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.406.593 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.466.099 2.796.143v3.24h-1.918c-1.504 0-1.795.715-1.795 1.763v2.313h3.588l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.406 24 22.676V1.325C24 .593 23.406 0 22.675 0z" /></svg>
                        </a>
                        <a href="https://twitter.com" aria-label="Twitter" className="hover:text-green-400 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557a9.94 9.94 0 01-2.828.775 4.932 4.932 0 002.165-2.724 9.864 9.864 0 01-3.127 1.195 4.916 4.916 0 00-8.38 4.482A13.939 13.939 0 011.671 3.149 4.916 4.916 0 003.195 9.72a4.9 4.9 0 01-2.228-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.935 4.935 0 01-2.224.084 4.919 4.919 0 004.588 3.417 9.867 9.867 0 01-6.102 2.105c-.395 0-.787-.023-1.175-.068a13.945 13.945 0 007.557 2.213c9.054 0 14.002-7.496 14.002-13.986 0-.213-.005-.425-.015-.636A10.012 10.012 0 0024 4.557z" /></svg>
                        </a>
                        <a href="https://instagram.com" aria-label="Instagram" className="hover:text-green-400 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5a4.25 4.25 0 00-4.25 4.25v8.5a4.25 4.25 0 004.25 4.25h8.5a4.25 4.25 0 004.25-4.25v-8.5a4.25 4.25 0 00-4.25-4.25h-8.5zm8.625 2.25a.875.875 0 11-1.75 0 .875.875 0 011.75 0zM12 7.75a4.25 4.25 0 110 8.5 4.25 4.25 0 010-8.5zm0 1.5a2.75 2.75 0 100 5.5 2.75 2.75 0 000-5.5z" /></svg>
                        </a>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} FoodShare. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
