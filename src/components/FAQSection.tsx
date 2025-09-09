import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQSection = () => {
  const [openItems, setOpenItems] = useState(new Set([0])); // First item open by default

  // Конкретные вопросы из ТЗ в аккордеоне
  const faqs = [
    {
      question: 'Есть ли у вас сертификаты на продукцию?',
      answer: 'Да, вся наша продукция имеет необходимые сертификаты соответствия и декларации о соответствии техническим регламентам. Мы работаем только с проверенными поставщиками, которые предоставляют полный пакет документов на свою продукцию.'
    },
    {
      question: 'Вы работаете по 223-ФЗ и 44-ФЗ?',
      answer: 'Да, мы работаем по федеральным законам о государственных закупках. Предоставляем все необходимые документы для участия в торгах, включая справки об отсутствии задолженностей, выписки из ЕГРЮЛ и другие требуемые документы.'
    },
    {
      question: 'Какой срок доставки в мой город?',
      answer: 'Срок доставки зависит от вашего региона и выбранной транспортной компании. По Москве и МО доставляем на следующий день. В регионы России — от 2 до 7 дней. Экспресс-доставка доступна в крупные города за 1-2 дня.'
    },
    {
      question: 'Можно ли заказать пробную партию?',
      answer: 'Конечно! Мы понимаем важность тестирования материалов перед крупными закупками. Предлагаем пробные партии материалов с хорошими скидками. Также у нас есть образцы некоторых материалов для ознакомления.'
    }
  ];

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ответы на частые вопросы
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openItems.has(index);
            return (
              <div
                key={index}
                className="bg-gray-50 rounded-lg shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-start hover:bg-gray-100 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0 mt-1">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-blue-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </button>
                
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-5">
                    <div className="border-t border-gray-200 pt-4">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;