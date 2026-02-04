import { Menu } from "lucide-react";
import { X } from "lucide-react";
import { useState } from "react";

export default function Navbar({scrolled}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className={`fixed top-0 w-full z-10 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-lg border-b border-slate-800' : 'bg-slate-950/20 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-15">
          <div className="flex items-center space-x-1 group cursor-pointer">
            <div>
              <img src="/Code Logo.png" alt="Modern V.P" className="h-10 w-10 sm:h-12 sm:w-12" />
            </div>
            <span className="text-lg sm:text-lg md:text-lg font-medium">
              <span className="text-white">Code</span>
              <span className="text-blue-400">Flow</span>
            </span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a href="#features" className="text-gray-300 hover:text-white text-xs lg:text-base transition-colors duration-200">Features</a>
            <a href="#pricing" className="text-gray-300 hover:text-white text-xs lg:text-base transition-colors duration-200">Pricing</a>
            <a href="#testimonials" className="text-gray-300 hover:text-white text-xs lg:text-base transition-colors duration-200">Testimonials</a>
          </div>

          <button className="md:hidden items-center p-2 text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen((prev) => !prev)}>
            {mobileMenuOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6"/>
            ) : (
              <Menu className="w-5 h-5 sm:w-6 sm:h-6"/>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in slide-in-from-top duration-500">
          <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4">
            <a href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-300 hover:text-white text-sm lg:text-base transition-colors duration-200"
            >Features</a>
            <a href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-300 hover:text-white text-sm lg:text-base transition-colors duration-200"
            >Pricing</a>
            <a href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-300 hover:text-white text-sm lg:text-base transition-colors duration-200"
            >Testimonials</a>
          </div>
        </div>
      )}
    </nav>
  );
}