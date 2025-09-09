import React from 'react';
import { Phone, Mail, MapPin, ChevronUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Логотип и краткое описание */}
          <div>
            <div className="text-3xl font-bold text-white mb-4">
              Dental-profex
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Надежные компоненты для безупречных протезов. Качество ваших протезов начинается с наших материалов.
            </p>
          </div>

          {/* Контакты: Телефон, Email, Адрес */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Контакты</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <Phone className="w-5 h-5 text-orange-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:+74951234567" className="text-gray-300 hover:text-white transition-colors">
                    +7 (495) 123-45-67
                  </a>
                  <p className="text-sm text-gray-400">Пн-Пт: 9:00-18:00</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="w-5 h-5 text-orange-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <a href="mailto:info@dental-profex.ru" className="text-gray-300 hover:text-white transition-colors">
                    info@dental-profex.ru
                  </a>
                  <p className="text-sm text-gray-400">Ответим в течение часа</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-orange-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">
                    г. Москва, ул. Примерная, д. 123
                  </p>
                  <p className="text-sm text-gray-400">Офис и склад</p>
                </div>
              </div>
            </div>
          </div>

          {/* Социальные сети и политика конфиденциальности */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Информация</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Политика конфиденциальности
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Пользовательское соглашение
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Сертификаты
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section с кнопкой "Наверх" */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Dental-profex. Все права защищены.
            </div>
            
            <button
              onClick={scrollToTop}
              className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg transition-colors flex items-center"
            >
              <ChevronUp className="w-5 h-5 mr-2" />
              Наверх
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;