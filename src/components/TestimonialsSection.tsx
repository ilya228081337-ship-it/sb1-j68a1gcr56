import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Слайдер с реальными именами, должностями, компаниями
  const testimonials = [
    {
      id: 1,
      name: 'Алексей Петров',
      position: 'Главный технолог',
      company: 'Стоматологическая лаборатория «Премиум»',
      text: 'Работаем с Dental-profex уже 3 года. Качество материалов на высшем уровне, а главное - стабильное. Никогда не подводят со сроками поставки.',
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      id: 2,
      name: 'Марина Сидорова',
      position: 'Директор',
      company: 'ООО «Дентал Арт»',
      text: 'Отличная техническая поддержка и грамотные менеджеры. Всегда помогут подобрать аналоги, если нужного материала нет в наличии. Рекомендую!',
      avatar: 'https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      id: 3,
      name: 'Дмитрий Козлов',
      position: 'Зубной техник',
      company: 'Клиника «Белоснежка»',
      text: 'Цены действительно конкурентные, а качество фрез превосходное. Работаю на станке Roland, все материалы подходят идеально. Очень доволен сотрудничеством.',
      avatar: 'https://images.pexels.com/photos/2182975/pexels-photo-2182975.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      id: 4,
      name: 'Елена Воронина',
      position: 'Главный врач',
      company: 'Стоматология «Здоровые зубы»',
      text: 'Быстрая доставка и удобные формы оплаты. Работаем и по безналичному расчету, и с отсрочкой платежа. Персональный менеджер всегда на связи.',
      avatar: 'https://images.pexels.com/photos/3768897/pexels-photo-3768897.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Нам доверяют ведущие лаборатории
          </h2>
        </div>

        <div className="relative">
          <div className="bg-gray-50 rounded-lg shadow-lg overflow-hidden">
            <div className="relative h-96 flex items-center">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`absolute inset-0 transition-all duration-500 ${
                    index === currentSlide 
                      ? 'opacity-100 translate-x-0' 
                      : index < currentSlide 
                        ? 'opacity-0 -translate-x-full' 
                        : 'opacity-0 translate-x-full'
                  }`}
                >
                  <div className="p-8 md:p-12 h-full flex flex-col justify-center">
                    <Quote className="w-12 h-12 text-blue-200 mb-6" />
                    
                    <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
                      "{testimonial.text}"
                    </blockquote>
                    
                    <div className="flex items-center">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover mr-4"
                      />
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">
                          {testimonial.name}
                        </h4>
                        <p className="text-blue-600 font-medium">
                          {testimonial.position}
                        </p>
                        <p className="text-gray-500">
                          {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-3 rounded-full shadow-lg transition-all z-10"
              >
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-3 rounded-full shadow-lg transition-all z-10"
              >
                <ChevronRight className="w-6 h-6 text-gray-700" />
              </button>
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide 
                    ? 'bg-blue-600 w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;