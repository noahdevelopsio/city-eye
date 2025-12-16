"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CES</span>
            </div>
            <span className="text-xl font-bold text-gray-900">City Eye Specialists</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className={`transition-colors duration-200 font-medium ${isActive("/") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}>
              Home
            </Link>
            <Link href="/about" className={`transition-colors duration-200 font-medium ${isActive("/about") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}>
              About
            </Link>
            <Link href="/specialists" className={`transition-colors duration-200 font-medium ${isActive("/specialists") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}>
              Specialists
            </Link>
            <Link href="/services" className={`transition-colors duration-200 font-medium ${isActive("/services") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}>
              Services
            </Link>
            <Link href="/referrals" className={`transition-colors duration-200 font-medium ${isActive("/referrals") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}>
              Referrals
            </Link>
            <Link href="/news" className={`transition-colors duration-200 font-medium ${isActive("/news") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}>
              News
            </Link>
            <Link href="/contact" className={`transition-colors duration-200 font-medium ${isActive("/contact") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}>
              Contact
            </Link>
            <Link
              href="/contact"
              className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-6 py-2 rounded-full font-semibold hover:from-blue-700 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className={`block px-3 py-2 rounded-md font-medium transition-colors duration-200 ${isActive("/") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`block px-3 py-2 rounded-md font-medium transition-colors duration-200 ${isActive("/about") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/specialists"
                className={`block px-3 py-2 rounded-md font-medium transition-colors duration-200 ${isActive("/specialists") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Specialists
              </Link>
              <Link
                href="/services"
                className={`block px-3 py-2 rounded-md font-medium transition-colors duration-200 ${isActive("/services") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/referrals"
                className={`block px-3 py-2 rounded-md font-medium transition-colors duration-200 ${isActive("/referrals") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Referrals
              </Link>
              <Link
                href="/news"
                className={`block px-3 py-2 rounded-md font-medium transition-colors duration-200 ${isActive("/news") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`}
                onClick={() => setIsMenuOpen(false)}
              >
                News
              </Link>
              <Link
                href="/contact"
                className={`block px-3 py-2 rounded-md font-medium transition-colors duration-200 ${isActive("/contact") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/contact"
                className="block mx-3 mt-4 bg-gradient-to-r from-blue-600 to-teal-500 text-white px-4 py-3 rounded-full font-semibold text-center hover:from-blue-700 hover:to-teal-600 transform hover:scale-105 transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
