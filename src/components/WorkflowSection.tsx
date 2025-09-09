import React from 'react';
import { FileText, Calculator, CreditCard, Package } from 'lucide-react';

const WorkflowSection = () => {
  // Простая схема из 4 шагов в виде иконок как в ТЗ
  const steps = [
    {
      number: '01',
      icon: FileText,
      title: 'Заявка',
      description: 'Вы оставляете запрос через сайт, звонок или почту'
    },
    {
      number: '02',
      icon: Calculator,
      title: 'Расчет',
      description: 'Менеджер готовит КП и отвечает на вопросы'
    },
    {
      number: '03',
      icon: CreditCard,
      title: 'Оплата и отгрузка',
      description: 'Заключаем договор, выставляем счет, отправляем заказ'
    },
    {
      number: '04',
      icon: Package,
      title: 'Получение и поддержка',
      description: 'Вы получаете заказ, мы остаемся на связи'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Схема работы
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {step.number}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;