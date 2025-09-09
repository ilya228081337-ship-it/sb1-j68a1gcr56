import React from 'react';
import { Shield, DollarSign, HeadphonesIcon, Truck, UserCheck, CreditCard } from 'lucide-react';

const WhyUsSection = () => {
  // Точно 6 блоков как в ТЗ
  const benefits = [
    {
      icon: Shield,
      title: 'Гарантия качества',
      description: 'Все материалы сертифицированы и соответствуют международным стандартам.'
    },
    {
      icon: DollarSign,
      title: 'Конкурентные цены',
      description: 'Прямые поставки от производителей позволяют предлагать лучшие цены.'
    },
    {
      icon: HeadphonesIcon,
      title: 'Экспертная поддержка',
      description: 'Поможем с подбором аналогов и решением технических вопросов.'
    },
    {
      icon: Truck,
      title: 'Отправка в день заказа',
      description: 'Быстрая доставка по всей России. Собственный склад с остатками.'
    },
    {
      icon: UserCheck,
      title: 'Персональный менеджер',
      description: 'Решает ваши вопросы оперативно и профессионально.'
    },
    {
      icon: CreditCard,
      title: 'Выбор формата оплаты',
      description: 'Нал, безнал, ООО, ИП. Удобные условия для любого бизнеса.'
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Работать с нами — выгодно и удобно
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div 
                key={index}
                className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;