import React, { useState, useCallback } from 'react';
import type { Student } from './types';
import { COURSE_MODULES } from './constants';
import WelcomeScreen from './components/WelcomeScreen';
import CourseView from './components/CourseView';
import ResultsScreen from './components/ResultsScreen';
import { LogoIcon } from './components/icons/LogoIcon';

const TEST_MODE_ID = 'TESTMODE_123';

const App: React.FC = () => {
  const [student, setStudent] = useState<Student | null>(null);
  const [attempted, setAttempted] = useState<boolean>(false);
  const [finalCorrectAnswers, setFinalCorrectAnswers] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, number> | null>(null);

  const totalQuestions = COURSE_MODULES.reduce((acc, module) => acc + module.questions.length, 0);

  const checkExistingAttempt = useCallback((id: string) => {
    if (id === TEST_MODE_ID) {
      setAttempted(false);
      return;
    }
    try {
      const attempts = JSON.parse(localStorage.getItem('courseAttempts') || '{}');
      if (attempts[id] !== undefined) {
        setFinalCorrectAnswers(attempts[id].score);
        setUserAnswers(attempts[id].answers);
        setAttempted(true);
      }
    } catch (error) {
      console.error("Failed to parse localStorage:", error);
    }
  }, []);

  const handleLogin = (studentData: Student) => {
    setStudent(studentData);
    checkExistingAttempt(studentData.id);
  };

  const handleQuizComplete = (correctCount: number, answers: Record<number, number>) => {
    setFinalCorrectAnswers(correctCount);
    setUserAnswers(answers);
    if (student && student.id !== TEST_MODE_ID) {
      try {
        const attempts = JSON.parse(localStorage.getItem('courseAttempts') || '{}');
        attempts[student.id] = { score: correctCount, answers: answers };
        localStorage.setItem('courseAttempts', JSON.stringify(attempts));
      } catch (error) {
        console.error("Failed to save to localStorage:", error);
      }
    }
  };
  
  const handleRestart = () => {
    setStudent(null);
    setAttempted(false);
    setFinalCorrectAnswers(null);
    setUserAnswers(null);
  };

  const renderContent = () => {
    if (!student) {
      return <WelcomeScreen onLogin={handleLogin} />;
    }
    const isTestMode = student.id === TEST_MODE_ID;
    if (attempted && finalCorrectAnswers !== null && userAnswers) {
        return <ResultsScreen correct={finalCorrectAnswers} total={totalQuestions} student={student} isRetry={true} onRestart={handleRestart} isTestMode={isTestMode} userAnswers={userAnswers} />;
    }
    if (finalCorrectAnswers !== null && userAnswers) {
      return <ResultsScreen correct={finalCorrectAnswers} total={totalQuestions} student={student} isRetry={false} onRestart={handleRestart} isTestMode={isTestMode} userAnswers={userAnswers} />;
    }
    return <CourseView onComplete={handleQuizComplete} />;
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <header className="w-full max-w-5xl mb-6 flex items-center justify-center space-x-4">
        <LogoIcon className="h-12 w-12 text-blue-600"/>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Curso Interactivo de Trastornos del Sueño</h1>
          <p className="text-sm sm:text-base text-slate-600">Formación para Residentes de Pediatría</p>
        </div>
      </header>
      <main className="w-full max-w-5xl">
        {renderContent()}
      </main>
      <footer className="w-full max-w-5xl mt-8 text-center text-xs text-slate-500">
        <p>Basado en el artículo: Turnbull JR, Farquhar M. Arch Dis Child Educ Pract Ed 2016;101:175-180.</p>
        <p>&copy; {new Date().getFullYear()} Creado con fines educativos.</p>
      </footer>
    </div>
  );
};

export default App;