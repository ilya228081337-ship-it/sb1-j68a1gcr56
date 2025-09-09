import React, { useState } from 'react';
import { Download, CheckCircle } from 'lucide-react';

const QuizSection = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({
    material: '',
    machine: '',
    contact: { name: '', phone: '', email: '' }
  });
  const [showResult, setShowResult] = useState(false);

  // Точно 3 вопроса как в ТЗ
  const handleMaterialSelect = (material) => {
    setAnswers({ ...answers, material });
    setCurrentStep(1);
  };

  const handleMachineSubmit = (e) => {
    e.preventDefault();
    setCurrentStep(2);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setShowResult(true);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({
      material: '',
      machine: '',
      contact: { name: '', phone: '', email: '' }
    });
    setShowResult(false);
  };

  if (showResult) {
    return (
      <section id="quiz" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Спасибо!
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Ваши ответы переданы специалисту. В ближайшее время мы подготовим 
              для вас КП и свяжемся с вами.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center">
                <Download className="w-5 h-5 mr-2" />
                Скачать общий прайс-лист
              </button>
              <button 
                onClick={resetQuiz}
                className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Пройти опрос заново
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ответьте на 3 вопроса и получите подборку подходящих материалов и коммерческое предложение
          </h2>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Progress Bar */}
          <div className="bg-gray-200 h-2">
            <div 
              className="bg-blue-600 h-2 transition-all duration-500"
              style={{ width: `${((currentStep + 1) / 3) * 100}%` }}
            />
          </div>

          <div className="p-8">
            {/* Вопрос 1: Какой основной материал вы обрабатываете? */}
            {currentStep === 0 && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Какой основной материал вы обрабатываете?
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['Диоксид циркония', 'Кобальт-хром', 'Титан', 'Воск/Пластмасса'].map((material) => (
                    <button
                      key={material}
                      onClick={() => handleMaterialSelect(material)}
                      className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 text-left"
                    >
                      <span className="text-lg text-gray-700">
                        {material}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Вопрос 2: Какая модель вашего станка? */}
            {currentStep === 1 && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Какая модель вашего станка?
                </h3>
                <form onSubmit={handleMachineSubmit} className="space-y-6">
                  <div>
                    <input
                      type="text"
                      required
                      value={answers.machine}
                      onChange={(e) => setAnswers({...answers, machine: e.target.value})}
                      className="w-full px-6 py-4 border border-gray-300 rounded-lg text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Например: Roland DWX-52, Zirkonzahn M5..."
                    />
                  </div>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(0)}
                      className="flex-1 border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-lg font-semibold transition-colors"
                    >
                      Назад
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                    >
                      Продолжить
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Вопрос 3: Куда прислать коммерческое предложение? */}
            {currentStep === 2 && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Куда прислать коммерческое предложение?
                </h3>
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Имя *
                    </label>
                    <input
                      type="text"
                      required
                      value={answers.contact.name}
                      onChange={(e) => setAnswers({
                        ...answers,
                        contact: { ...answers.contact, name: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Введите ваше имя"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Телефон/Email *
                    </label>
                    <input
                      type="text"
                      required
                      value={answers.contact.phone}
                      onChange={(e) => setAnswers({
                        ...answers,
                        contact: { ...answers.contact, phone: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+7 (999) 123-45-67 или your@email.com"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="flex-1 border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-lg font-semibold transition-colors"
                    >
                      Назад
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                    >
                      Получить КП
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuizSection;