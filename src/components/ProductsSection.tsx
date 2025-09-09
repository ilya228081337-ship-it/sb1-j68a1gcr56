import React, { useState } from 'react';
import ProductModal from './ProductModal';

const ProductsSection = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Ровно 6 категорий как в ТЗ
  const products = [
    {
      id: 1,
      title: 'Фрезы для стоматологических станков',
      description: 'Высокая точность резки и долгий срок службы для работы с диоксидом циркония и кобальт-хромом.',
      image: 'https://images.pexels.com/photos/3845624/pexels-photo-3845624.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      benefits: [
        'Высокая износостойкость',
        'Низкий уровень вибрации', 
        'Оптимальное охлаждение',
        'Точность обработки'
      ],
      gallery: [
        'https://images.pexels.com/photos/3845624/pexels-photo-3845624.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/4270088/pexels-photo-4270088.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/6812522/pexels-photo-6812522.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/6812431/pexels-photo-6812431.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
      ]
    },
    {
      id: 2,
      title: 'Диски циркониевые',
      description: 'Высококачественные заготовки для изготовления эстетичных и прочных зубных конструкций.',
      image: 'https://images.pexels.com/photos/6812522/pexels-photo-6812522.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      benefits: [
        'Отличная биосовместимость',
        'Высокая прочность',
        'Естественная прозрачность',
        'Простота обработки'
      ],
      gallery: [
        'https://images.pexels.com/photos/6812522/pexels-photo-6812522.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/3845624/pexels-photo-3845624.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
      ]
    },
    {
      id: 3,
      title: 'Воск для моделирования',
      description: 'Профессиональные воски для создания точных восковых моделей зубных протезов.',
      image: 'https://images.pexels.com/photos/305563/pexels-photo-305563.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      benefits: [
        'Оптимальная пластичность',
        'Минимальная усадка',
        'Легкая обработка',
        'Чистое выгорание'
      ],
      gallery: [
        'https://images.pexels.com/photos/305563/pexels-photo-305563.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
      ]
    },
    {
      id: 4,
      title: 'Полимерные материалы',
      description: 'Современные композитные материалы для временных и постоянных конструкций.',
      image: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      benefits: [
        'Широкая цветовая гамма',
        'Высокая прочность',
        'Простота полировки',
        'Стабильность цвета'
      ],
      gallery: [
        'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/4270088/pexels-photo-4270088.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
      ]
    },
    {
      id: 5,
      title: 'Абразивные материалы',
      description: 'Диски, боры и пасты для финишной обработки и полировки зубных конструкций.',
      image: 'https://images.pexels.com/photos/4270088/pexels-photo-4270088.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      benefits: [
        'Равномерная зернистость',
        'Долгий срок службы',
        'Отличное качество полировки',
        'Различные размеры'
      ],
      gallery: [
        'https://images.pexels.com/photos/4270088/pexels-photo-4270088.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/3845624/pexels-photo-3845624.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
      ]
    },
    {
      id: 6,
      title: 'Инструменты для CAD/CAM',
      description: 'Специализированные инструменты и аксессуары для фрезерных станков.',
      image: 'https://images.pexels.com/photos/6812431/pexels-photo-6812431.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      benefits: [
        'Высокая точность',
        'Совместимость с популярными станками',
        'Надежность и долговечность',
        'Простота установки'
      ],
      gallery: [
        'https://images.pexels.com/photos/6812431/pexels-photo-6812431.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/3845624/pexels-photo-3845624.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
      ]
    }
  ];

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Качественные материалы для каждого этапа работы
          </h2>
        </div>

        {/* Сетка из 6 карточек */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{product.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Узнать подробнее
                  </button>
                  <button className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Получить прайс
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </section>
  );
};

export default ProductsSection;