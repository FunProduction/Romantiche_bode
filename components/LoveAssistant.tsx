import React, { useState } from 'react';
import { Sparkles, Send, PenTool, HeartHandshake, ScrollText } from 'lucide-react';
import { generateRomanticContent } from '../services/geminiService';
import { LoadingState } from '../types';

export const LoveAssistant: React.FC = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState<LoadingState>(LoadingState.IDLE);
  const [mode, setMode] = useState<'poem' | 'advice' | 'letter'>('poem');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(LoadingState.LOADING);
    try {
      const text = await generateRomanticContent(input, mode);
      setResult(text);
      setLoading(LoadingState.SUCCESS);
    } catch (err) {
      setResult("Oeps, onze muze is even afgeleid. Controleer je API sleutel.");
      setLoading(LoadingState.ERROR);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-rose-100 overflow-hidden">
      <div className="bg-rose-900 p-6 text-white text-center">
        <Sparkles className="mx-auto mb-2 text-rose-300" size={32} />
        <h3 className="text-2xl font-serif font-bold">De Liefdes Assistent</h3>
        <p className="text-rose-200 text-sm mt-1">Laat AI je helpen met de taal van de liefde</p>
      </div>

      <div className="p-6">
        {/* Mode Selection */}
        <div className="flex justify-center gap-2 mb-6">
          <button
            onClick={() => setMode('poem')}
            className={`p-3 rounded-lg flex flex-col items-center gap-1 transition-all ${
              mode === 'poem' ? 'bg-rose-100 text-rose-800 ring-2 ring-rose-500' : 'bg-gray-50 text-gray-500 hover:bg-rose-50'
            }`}
            title="Gedicht"
          >
            <PenTool size={20} />
            <span className="text-xs font-bold">Gedicht</span>
          </button>
          <button
            onClick={() => setMode('letter')}
            className={`p-3 rounded-lg flex flex-col items-center gap-1 transition-all ${
              mode === 'letter' ? 'bg-rose-100 text-rose-800 ring-2 ring-rose-500' : 'bg-gray-50 text-gray-500 hover:bg-rose-50'
            }`}
            title="Liefdesbrief"
          >
            <ScrollText size={20} />
            <span className="text-xs font-bold">Brief</span>
          </button>
          <button
            onClick={() => setMode('advice')}
            className={`p-3 rounded-lg flex flex-col items-center gap-1 transition-all ${
              mode === 'advice' ? 'bg-rose-100 text-rose-800 ring-2 ring-rose-500' : 'bg-gray-50 text-gray-500 hover:bg-rose-50'
            }`}
            title="Advies"
          >
            <HeartHandshake size={20} />
            <span className="text-xs font-bold">Advies</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {mode === 'poem' ? 'Waar moet het gedicht over gaan?' : 
               mode === 'letter' ? 'Voor wie is de brief en wat wil je zeggen?' : 
               'Wat is je vraag over de liefde?'}
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                mode === 'poem' ? "Bijv. Voor Sarah, over haar blauwe ogen..." : 
                mode === 'letter' ? "Bijv. Voor mijn man Jan, voor ons 10-jarig jubileum..." :
                "Bijv. Hoe maak ik het goed na een ruzie?"
              }
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-shadow text-sm resize-none h-24"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading === LoadingState.LOADING || !input.trim()}
            className="w-full bg-rose-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading === LoadingState.LOADING ? (
              <span className="animate-pulse">Aan het schrijven...</span>
            ) : (
              <>
                <Sparkles size={18} />
                <span>Genereer {mode === 'poem' ? 'Gedicht' : mode === 'letter' ? 'Brief' : 'Advies'}</span>
              </>
            )}
          </button>
        </form>

        {result && (
          <div className="mt-6 animate-fade-in">
            <div className="bg-rose-50 p-4 rounded-lg border border-rose-100 relative">
               <h4 className="text-rose-900 font-serif font-bold mb-2 text-sm uppercase tracking-wide">Resultaat:</h4>
               <p className="text-gray-800 italic whitespace-pre-wrap font-serif text-sm leading-relaxed">
                 "{result}"
               </p>
               <div className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-sm border border-rose-100">
                 <Send size={14} className="text-rose-500" />
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};