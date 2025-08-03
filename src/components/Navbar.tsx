import React from 'react';
import { Leaf } from 'lucide-react';

interface NavbarProps {
  className?: string;
}

const Navbar: React.FC<NavbarProps> = ({ className = '' }) => {
  const navLinks = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Program', href: '#program' },
    { label: 'Layanan', href: '#layanan' },
  ];

  const handleNavClick = (href: string) => {
    // Handle navigation - you can implement routing logic here
    console.log(`Navigating to: ${href}`);
  };

  const handleLoginClick = () => {
    // Handle login action
    console.log('Login clicked');
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${className}`}>
      {/* Background with blur effect */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md"></div>
      
      {/* Navbar content */}
      <div className="relative px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo with leaf icon */}
          <div className="flex items-center space-x-2">
            <Leaf className="w-6 h-6 text-green-500" />
            <span className="text-2xl font-bold">
              <span className="text-blue-500">Sustaini</span>
              <span className="text-orange-500">fy</span>
            </span>
          </div>

          {/* Right side: Navigation Links + Login Button */}
          <div className="flex items-center space-x-8">
            {/* Navigation Links - Hidden on small screens */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-white text-sm font-medium hover:text-gray-200 transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Login Button */}
            <button
              onClick={handleLoginClick}
              className="bg-white text-black px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors duration-200"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;