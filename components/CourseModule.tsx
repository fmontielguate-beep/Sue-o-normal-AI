import React from 'react';
import type { CourseModule } from '../types';
import { QuestionIcon } from './icons/QuestionIcon';
import { SummaryIcon } from './icons/SummaryIcon';
import { COURSE_MODULES } from '../constants';

interface CourseModuleProps {
  module: CourseModule;
  moduleIndex: number;
  userAnswers: Record<number, number>;
  onAnswer: (questionIndex: number, optionIndex: number) => void;
}

const CourseModuleComponent: React.FC<CourseModuleProps> = ({ module, moduleIndex, userAnswers, onAnswer }) => {
  const globalQuestionIndexOffset = COURSE_MODULES.slice(0, moduleIndex).reduce((acc, m) => acc + m.questions.length, 0);

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800 mb-4 border-b-2 border-blue-500 pb-2">{module.title}</h2>
      <div className="prose max-w-none text-slate-700" dangerouslySetInnerHTML={{ __html: module.content }} />
      
      <div className="mt-8 bg-slate-50 p-4 rounded-lg border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-2 flex items-center"><SummaryIcon className="h-5 w-5 mr-2 text-blue-600"/>Resumen del Módulo</h3>
        <p className="text-slate-600">{module.summary}</p>
      </div>
      
      <div className="mt-8">
        <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center"><QuestionIcon className="h-6 w-6 mr-2 text-blue-600"/>Autoevaluación</h3>
        <div className="space-y-6">
          {module.questions.map((q, qIndex) => {
            const globalIndex = globalQuestionIndexOffset + qIndex;
            return (
              <div key={globalIndex} className="bg-white p-4 rounded-md border border-slate-200">
                <p className="font-semibold text-slate-800 mb-3">{qIndex + 1}. {q.text}</p>
                <div className="space-y-2">
                  {q.options.map((option, oIndex) => (
                    <label key={oIndex} className="flex items-center p-2 rounded-md transition hover:bg-slate-100 cursor-pointer">
                      <input
                        type="radio"
                        name={`question-${globalIndex}`}
                        checked={userAnswers[globalIndex] === oIndex}
                        onChange={() => onAnswer(globalIndex, oIndex)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300"
                      />
                      <span className="ml-3 text-slate-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CourseModuleComponent;