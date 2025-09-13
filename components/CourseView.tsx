import React, { useState } from 'react';
import { COURSE_MODULES } from '../constants';
import ProgressBar from './ProgressBar';
import CourseModuleComponent from './CourseModule';

interface CourseViewProps {
  onComplete: (correctCount: number, answers: Record<number, number>) => void;
}

const CourseView: React.FC<CourseViewProps> = ({ onComplete }) => {
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const handleAnswer = (questionIndex: number, optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const calculateResults = () => {
    let correctAnswers = 0;
    let globalQuestionIndex = 0;
    COURSE_MODULES.forEach(module => {
      module.questions.forEach(question => {
        if (answers[globalQuestionIndex] === question.correctOption) {
          correctAnswers++;
        }
        globalQuestionIndex++;
      });
    });
    return correctAnswers;
  };
  
  const handleNext = () => {
    if (currentModuleIndex < COURSE_MODULES.length - 1) {
      setCurrentModuleIndex(prev => prev + 1);
    } else {
      onComplete(calculateResults(), answers);
    }
  };

  const handlePrev = () => {
    if (currentModuleIndex > 0) {
      setCurrentModuleIndex(prev => prev - 1);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg animate-fade-in-up">
      <ProgressBar current={currentModuleIndex + 1} total={COURSE_MODULES.length} />
      <CourseModuleComponent
        module={COURSE_MODULES[currentModuleIndex]}
        moduleIndex={currentModuleIndex}
        userAnswers={answers}
        onAnswer={handleAnswer}
      />
      <div className="mt-8 flex justify-between items-center">
        <button
          onClick={handlePrev}
          disabled={currentModuleIndex === 0}
          className="bg-slate-300 text-slate-700 font-bold py-2 px-6 rounded-md hover:bg-slate-400 disabled:bg-slate-200 disabled:cursor-not-allowed transition"
        >
          Anterior
        </button>
        <button
          onClick={handleNext}
          className="bg-blue-600 text-white font-bold py-2 px-6 rounded-md hover:bg-blue-700 transition"
        >
          {currentModuleIndex === COURSE_MODULES.length - 1 ? 'Finalizar y Ver Resultados' : 'Siguiente'}
        </button>
      </div>
    </div>
  );
};

export default CourseView;