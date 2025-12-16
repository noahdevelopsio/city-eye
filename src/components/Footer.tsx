import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-teal-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CES</span>
              </div>
              <span className="text-xl font-bold">City Eye Specialists</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Providing exceptional ophthalmic care with individually tailored treatments for patients throughout Auckland, New Zealand.
            </p>
            <div className="flex space-x-4">
              {/* Social Media Links - Placeholder */}
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-300 hover:text-white transition-colors duration-200">Home</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors duration-200">About Us</Link></li>
              <li><Link href="/specialists" className="text-gray-300 hover:text-white transition-colors duration-200">Our Specialists</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-white transition-colors duration-200">Services</Link></li>
              <li><Link href="/referrals" className="text-gray-300 hover:text-white transition-colors duration-200">Referrals</Link></li>
              <li><Link href="/news" className="text-gray-300 hover:text-white transition-colors duration-200">News & Resources</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link href="/services/cataracts" className="text-gray-300 hover:text-white transition-colors duration-200">Cataracts</Link></li>
              <li><Link href="/services/glaucoma" className="text-gray-300 hover:text-white transition-colors duration-200">Glaucoma</Link></li>
              <li><Link href="/services/retina" className="text-gray-300 hover:text-white transition-colors duration-200">Retina</Link></li>
              <li><Link href="/services/eyelid-surgery" className="text-gray-300 hover:text-white transition-colors duration-200">Eyelid Surgery</Link></li>
              <li><Link href="/services/dry-eye" className="text-gray-300 hover:text-white transition-colors duration-200">Dry Eye Treatment</Link></li>
              <li><Link href="/services/general-eye-care" className="text-gray-300 hover:text-white transition-colors duration-200">General Eye Care</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-white mb-1">Auckland City</h4>
                <p className="text-gray-300 text-sm">Level 6, 82 Symonds Street<br />Auckland City 1010</p>
                <p className="text-gray-300 text-sm flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+6493076565" className="hover:text-white">+64 9 307 6565</a>
                </p>
              </div>
              <div>
                <h4 className="font-medium text-white mb-1">Howick / Ormiston</h4>
                <p className="text-gray-300 text-sm">2/10 Wellington Street<br />Howick, Auckland 2014</p>
                <p className="text-gray-300 text-sm flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+6495344079" className="hover:text-white">+64 9 534 4079</a>
                </p>
              </div>
              <div>
                <h4 className="font-medium text-white mb-1">Port Harcourt</h4>
                <p className="text-gray-300 text-sm">Plot 133 LNG Road<br />Amadi-Ama Road, Port Harcourt</p>
                <p className="text-gray-300 text-sm flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+2348054920595" className="hover:text-white">+234 805 492 0595</a>
                </p>
              </div>
              <p className="text-gray-300 text-sm flex items-center">
                <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@cityeye.co.nz" className="hover:text-white">info@cityeye.co.nz</a>
              </p>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-wrap justify-center items-center gap-6 mb-6">
            <span className="text-gray-400 text-sm">Trusted by Auckland's leading healthcare providers</span>
            {/* Trust badges would go here */}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} City Eye Specialists. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </Link>
              <Link href="/accessibility" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
