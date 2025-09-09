import React, { useState } from 'react';
import { Download, Phone, X } from 'lucide-react';

const CTASection = () => {
  const [showPriceForm, setShowPriceForm] = useState(false);
  const [showCallForm, setShowCallForm] = useState(false);
  const [priceFormData, setPriceFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  });
  const [callFormData, setCallFormData] = useState({
    name: '',
    phone: ''
  });

  const handlePriceFormSubmit = (e) => {
    e.preventDefault();
    console.log('Price form submitted:', priceFormData);
    setShowPriceForm(false);
    setPriceFormData({ name: '', email: '', phone: '', company: '' });
  };

  const handleCallFormSubmit = (e) => {
    e.preventDefault();
    console.log('Call form submitted:', callFormData);
    setShowCallForm(false);
    setCallFormData({ name: '', phone: '' });
  };

  return (
    <section className="py-20 bg-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Готовы сделать работу вашей лаборатории эффективнее?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Свяжитесь с нами любым удобным способом
          </p>

          {/* Две кнопки как в ТЗ */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setShowPriceForm(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
            >
              <Download className="mr-3 w-6 h-6" />
              Получить полный прайс-лист
            </button>
            
            <button 
              onClick={() => setShowCallForm(true)}
              className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center justify-center"
            >
              <Phone className="mr-3 w-6 h-6" />
              Заказать звонок
            </button>
          </div>
        </div>
      </div>

      {/* Форма прайс-листа (Имя, Email/Телефон, Название компании) */}
      {showPriceForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Получить полный прайс-лист</h3>
              <button 
                onClick={() => setShowPriceForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handlePriceFormSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Имя *
                </label>
                <input
                  type="text"
                  required
                  value={priceFormData.name}
                  onChange={(e) => setPriceFormData({...priceFormData, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ваше имя"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email/Телефон *
                </label>
                <input
                  type="text"
                  required
                  value={priceFormData.email}
                  onChange={(e) => setPriceFormData({...priceFormData, email: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your@email.com или +7 (999) 123-45-67"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Название компании
                </label>
                <input
                  type="text"
                  value={priceFormData.company}
                  onChange={(e) => setPriceFormData({...priceFormData, company: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="ООО «Название»"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors mt-6"
              >
                Получить прайс-лист
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Форма заказа звонка (Имя и Телефон) */}
      {showCallForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Заказать звонок</h3>
              <button 
                onClick={() => setShowCallForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleCallFormSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Имя *
                </label>
                <input
                  type="text"
                  required
                  value={callFormData.name}
                  onChange={(e) => setCallFormData({...callFormData, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ваше имя"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Телефон *
                </label>
                <input
                  type="tel"
                  required
                  value={callFormData.phone}
                  onChange={(e) => setCallFormData({...callFormData, phone: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+7 (999) 123-45-67"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors mt-6"
              >
                Заказать звонок
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default CTASection;