import React, { useState } from 'react';
import { Phone, Mail, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-blue-900">
              Dental-profex
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#products" className="text-gray-700 hover:text-blue-900 transition-colors">
              Продукция
            </a>
            <a href="#why-us" className="text-gray-700 hover:text-blue-900 transition-colors">
              Преимущества
            </a>
            <a href="#quiz" className="text-gray-700 hover:text-blue-900 transition-colors">
              Подбор решения
            </a>
            <a href="#faq" className="text-gray-700 hover:text-blue-900 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600">
              <Phone className="w-4 h-4 mr-2" />
              +7 (495) 123-45-67
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Mail className="w-4 h-4 mr-2" />
              info@dental-profex.ru
            </div>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="space-y-4">
              <a
                href="#products"
                className="block text-gray-700 hover:text-blue-900"
                onClick={() => setIsMenuOpen(false)}
              >
                Продукция
              </a>
              <a
                href="#why-us"
                className="block text-gray-700 hover:text-blue-900"
                onClick={() => setIsMenuOpen(false)}
              >
                Преимущества
              </a>
              <a
                href="#quiz"
                className="block text-gray-700 hover:text-blue-900"
                onClick={() => setIsMenuOpen(false)}
              >
                Подбор решения
              </a>
              <a
                href="#faq"
                className="block text-gray-700 hover:text-blue-900"
                onClick={() => setIsMenuOpen(false)}
              >
                FAQ
              </a>
            </nav>
            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                +7 (495) 123-45-67
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                info@dental-profex.ru
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;