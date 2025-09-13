import React, { useState } from 'react';
import type { Student } from '../types';
import { MailIcon } from './icons/MailIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { COURSE_MODULES } from '../constants';

interface ResultsScreenProps {
  correct: number;
  total: number;
  student: Student;
  isRetry: boolean;
  onRestart: () => void;
  isTestMode: boolean;
  userAnswers: Record<number, number>;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ correct, total, student, isRetry, onRestart, isTestMode, userAnswers }) => {
  const [showManualEmail, setShowManualEmail] = useState(false);
  const [copiedStates, setCopiedStates] = useState({ to: false, subject: false, body: false });
  const [showReview, setShowReview] = useState(false);
  const incorrect = total - correct;
  
  const recipient = 'fmontielguate@gmail.com';
  const subject = `Resultados del Curso de Sueño Infantil - ${student.nombre} ${student.apellidos}`;
  const body = 
`Estimado Dr. Montiel,

Adjunto los resultados del curso sobre trastornos del sueño en pediatría:

Estudiante: ${student.nombre} ${student.apellidos}
ID: ${student.id}

--- RESULTADOS ---
Respuestas Correctas: ${correct} de ${total}
Respuestas Incorrectas: ${incorrect} de ${total}

Saludos cordiales.`;

  const handleSendEmailClick = () => {
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setShowManualEmail(true);
  };
  
  const copyToClipboard = (text: string, field: 'to' | 'subject' | 'body') => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedStates(prev => ({ ...prev, [field]: true }));
      setTimeout(() => setCopiedStates(prev => ({ ...prev, [field]: false })), 2000);
    });
  };

  const ResultsDisplay: React.FC<{isWarning?: boolean}> = ({ isWarning = false }) => (
    <div className={`bg-slate-100 p-4 rounded-lg ${isWarning ? 'border-t-4 border-amber-500' : 'border-t-4 border-green-500'}`}>
      <p className="text-lg text-slate-700 mb-4">Tu resultado final es:</p>
      <div className="flex justify-around text-center">
        <div>
          <p className="text-4xl font-bold text-green-600">{correct}</p>
          <p className="text-sm font-medium text-slate-600">Correctas</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-red-500">{incorrect}</p>
          <p className="text-sm font-medium text-slate-600">Incorrectas</p>
        </div>
      </div>
    </div>
  );

  const EmailManualInstructions = () => (
    <div className="mt-6 text-left p-4 bg-slate-50 border border-slate-200 rounded-lg">
        <h3 className="font-semibold text-slate-800 mb-2">¿No se abrió tu app de correo?</h3>
        <p className="text-sm text-slate-600 mb-4">Puedes enviar los resultados manualmente. Simplemente copia y pega los siguientes campos en tu cliente de correo preferido (ej. Gmail, Outlook).</p>
        <div className="space-y-3">
            <div className="flex items-center">
                <span className="font-semibold text-sm w-20">Para:</span>
                <input type="text" readOnly value={recipient} className="flex-grow p-1 border border-slate-300 rounded-l-md bg-white text-sm" />
                <button onClick={() => copyToClipboard(recipient, 'to')} className="bg-slate-200 p-1.5 border border-l-0 border-slate-300 rounded-r-md hover:bg-slate-300 text-slate-600 text-xs w-20 text-center">{copiedStates.to ? '¡Copiado!' : 'Copiar'}</button>
            </div>
            <div className="flex items-center">
                <span className="font-semibold text-sm w-20">Asunto:</span>
                <input type="text" readOnly value={subject} className="flex-grow p-1 border border-slate-300 rounded-l-md bg-white text-sm" />
                <button onClick={() => copyToClipboard(subject, 'subject')} className="bg-slate-200 p-1.5 border border-l-0 border-slate-300 rounded-r-md hover:bg-slate-300 text-slate-600 text-xs w-20 text-center">{copiedStates.subject ? '¡Copiado!' : 'Copiar'}</button>
            </div>
            <div className="flex items-start">
                <span className="font-semibold text-sm w-20 pt-1">Cuerpo:</span>
                <textarea readOnly value={body} rows={5} className="flex-grow p-1 border border-slate-300 rounded-l-md bg-white text-sm" />
                <button onClick={() => copyToClipboard(body, 'body')} className="bg-slate-200 p-1.5 border border-l-0 border-slate-300 rounded-r-md self-stretch hover:bg-slate-300 text-slate-600 text-xs w-20 text-center flex items-center justify-center">{copiedStates.body ? '¡Copiado!' : 'Copiar'}</button>
            </div>
        </div>
    </div>
  );
  
  const AnswersReview = () => {
    let globalQuestionIndex = 0;
    return (
        <div className="mt-6 text-left p-4 bg-slate-50 border border-slate-200 rounded-lg max-w-full">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Revisión de Respuestas</h3>
            <div className="space-y-6">
                {COURSE_MODULES.map((module, moduleIndex) => (
                    <div key={moduleIndex}>
                        <h4 className="font-bold text-slate-700 mb-2">{module.title}</h4>
                        {module.questions.map((q, qIndex) => {
                            const userAnswerIndex = userAnswers[globalQuestionIndex];
                            const isCorrect = userAnswerIndex === q.correctOption;
                            const currentIndex = globalQuestionIndex++;
                            
                            return (
                                <div key={currentIndex} className="p-3 border-l-4 rounded-r-md bg-white text-sm"
                                    style={{ borderColor: isCorrect ? '#22c55e' : '#ef4444' }}>
                                    <p className="font-semibold text-slate-900 mb-2">{qIndex + 1}. {q.text}</p>
                                    <div className="flex items-center">
                                        {isCorrect ? (
                                            <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                                        ) : (
                                            <XCircleIcon className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" />
                                        )}
                                        <p className="text-slate-700">
                                          <span className="font-medium">Tu respuesta:</span> {userAnswerIndex !== undefined ? q.options[userAnswerIndex] : "No respondida"}
                                        </p>
                                    </div>
                                    {!isCorrect && (
                                        <div className="mt-1 flex items-center pl-7">
                                            <p className="text-green-700">
                                                <span className="font-medium">Respuesta correcta:</span> {q.options[q.correctOption]}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
  };


  if (isRetry) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-lg text-center animate-fade-in-up max-w-2xl mx-auto">
        <AlertTriangleIcon className="h-16 w-16 text-amber-500 mx-auto mb-4"/>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Intento ya Registrado</h2>
        <p className="text-slate-600 mb-4">
          Hola <span className="font-semibold">{student.nombre}</span>, nuestro sistema indica que ya completaste este curso con el ID <span className="font-semibold">{student.id}</span>.
        </p>
        <p className="text-slate-600 mb-6">Solo se permite un intento por número de identificación. A continuación se muestra tu resultado guardado.</p>
        <ResultsDisplay isWarning={true} />
        <div className="mt-8 space-y-4 sm:space-y-0 sm:flex sm:gap-4 justify-center">
          <button
              onClick={() => setShowReview(!showReview)}
              className="inline-flex items-center justify-center w-full sm:w-auto bg-slate-600 text-white font-bold py-2 px-6 rounded-md hover:bg-slate-700"
          >
              {showReview ? 'Ocultar Revisión' : 'Revisar Respuestas'}
          </button>
          <button
            onClick={onRestart}
            className="inline-flex items-center justify-center w-full sm:w-auto bg-slate-200 text-slate-700 font-bold py-2 px-6 rounded-md hover:bg-slate-300"
          >
            Volver al Inicio
          </button>
        </div>
        {showReview && <AnswersReview />}
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg text-center animate-fade-in-up max-w-2xl mx-auto">
      <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4"/>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">¡Felicitaciones, {student.nombre}!</h2>
      <p className="text-slate-600 mb-6">Has completado el curso de trastornos del sueño en pediatría.</p>
      
      <div className="mb-8">
        <ResultsDisplay />
      </div>

      <div className="mt-8 space-y-4 sm:space-y-0 sm:flex sm:flex-row-reverse sm:gap-4 justify-center">
         <button
            onClick={handleSendEmailClick}
            className="inline-flex items-center justify-center w-full sm:w-auto bg-indigo-600 text-white font-bold py-3 px-6 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
        >
            <MailIcon className="h-5 w-5 mr-2"/>
            Enviar Resultados
        </button>
         <button
            onClick={() => setShowReview(!showReview)}
            className="inline-flex items-center justify-center w-full sm:w-auto bg-slate-600 text-white font-bold py-2 px-6 rounded-md hover:bg-slate-700"
        >
            {showReview ? 'Ocultar Revisión' : 'Revisar Respuestas'}
        </button>
        <button
          onClick={onRestart}
          className="inline-flex items-center justify-center w-full sm:w-auto bg-slate-200 text-slate-700 font-bold py-3 px-6 rounded-md hover:bg-slate-300"
        >
          Volver al Inicio
        </button>
      </div>

      {isTestMode && (
        <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-md text-sm text-blue-700">
            <p><span className="font-semibold">Modo de Prueba:</span> Tus resultados no han sido guardados.</p>
        </div>
      )}

      {showManualEmail && <EmailManualInstructions />}
      {showReview && <AnswersReview />}

    </div>
  );
};

export default ResultsScreen;