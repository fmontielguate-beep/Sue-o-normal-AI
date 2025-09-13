import React, { useState } from 'react';
import type { Student } from '../types';

interface WelcomeScreenProps {
  onLogin: (student: Student) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onLogin }) => {
  const [formData, setFormData] = useState({ nombre: '', apellidos: '', id: '' });
  const [formError, setFormError] = useState('');
  const [showTestModeInput, setShowTestModeInput] = useState(false);
  const [testPassword, setTestPassword] = useState('');
  const [testError, setTestError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nombre || !formData.apellidos || !formData.id) {
      setFormError('Todos los campos son obligatorios.');
      return;
    }
    setFormError('');
    onLogin(formData);
  };
  
  const handleTestModeClick = () => {
    setShowTestModeInput(true);
  };
  
  const handleTestPasswordSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (testPassword === 'Helena2016') {
        onLogin({
            nombre: 'Usuario',
            apellidos: 'de Prueba',
            id: 'TESTMODE_123'
        });
      } else {
        setTestError('Contraseña incorrecta.');
      }
  };


  return (
    <div className="bg-white p-8 rounded-xl shadow-lg animate-fade-in-up max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">Bienvenido al Curso</h2>
      <p className="text-center text-slate-600 mb-6">Por favor, introduce tus datos para comenzar.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-slate-700 mb-1">Nombre</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Ej: Juan"
          />
        </div>
        <div>
          <label htmlFor="apellidos" className="block text-sm font-medium text-slate-700 mb-1">Apellidos</label>
          <input
            type="text"
            id="apellidos"
            name="apellidos"
            value={formData.apellidos}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Ej: Pérez García"
          />
        </div>
        <div>
          <label htmlFor="id" className="block text-sm font-medium text-slate-700 mb-1">Número de Identificación</label>
          <input
            type="text"
            id="id"
            name="id"
            value={formData.id}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Ej: Cédula, Colegiado, etc."
          />
        </div>
        {formError && <p className="text-red-500 text-sm text-center">{formError}</p>}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-105"
        >
          Comenzar Curso
        </button>
      </form>
      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-slate-300" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-white px-2 text-sm text-slate-500">o</span>
        </div>
      </div>
      
      {!showTestModeInput ? (
        <button
            onClick={handleTestModeClick}
            type="button"
            className="w-full bg-slate-100 text-slate-700 font-bold py-2 px-4 rounded-md hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition"
        >
            Entrar en Modo Prueba
        </button>
      ) : (
        <form onSubmit={handleTestPasswordSubmit} className="space-y-3 p-4 bg-slate-50 rounded-md border border-slate-200">
            <label htmlFor="testPassword" className="block text-sm font-medium text-slate-700">Contraseña de Prueba</label>
            <input
                type="password"
                id="testPassword"
                value={testPassword}
                onChange={(e) => {
                    setTestPassword(e.target.value);
                    setTestError('');
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                autoFocus
            />
            {testError && <p className="text-red-500 text-sm">{testError}</p>}
            <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition">Confirmar</button>
                <button type="button" onClick={() => setShowTestModeInput(false)} className="flex-1 bg-slate-200 text-slate-700 font-bold py-2 px-4 rounded-md hover:bg-slate-300 transition">Cancelar</button>
            </div>
        </form>
      )}
    </div>
  );
};

export default WelcomeScreen;