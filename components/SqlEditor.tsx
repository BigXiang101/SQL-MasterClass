import React from 'react';
import { Language } from '../types';
import { UI_TEXT } from '../constants';

interface SqlEditorProps {
  code: string;
  onChange: (code: string) => void;
  onRun: () => void;
  loading: boolean;
  lang: Language;
}

export const SqlEditor: React.FC<SqlEditorProps> = ({ code, onChange, onRun, loading, lang }) => {
  const t = UI_TEXT[lang];

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e] rounded-lg border border-gray-700 overflow-hidden shadow-lg">
      <div className="bg-[#252526] px-4 py-2 border-b border-gray-700 flex justify-between items-center">
        <span className="text-sm text-gray-400 font-mono">query.sql</span>
        <button
          onClick={onRun}
          disabled={loading}
          className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-all flex items-center gap-2
            ${loading 
              ? 'bg-gray-600 cursor-not-allowed text-gray-300' 
              : 'bg-green-600 hover:bg-green-500 text-white shadow-green-900/20 shadow-lg'
            }`}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t.running}
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              {t.runQuery}
            </>
          )}
        </button>
      </div>
      <div className="flex-1 relative">
        <textarea
          value={code}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-full bg-[#1e1e1e] text-gray-200 font-mono p-4 resize-none focus:outline-none text-base leading-relaxed"
          spellCheck="false"
          placeholder="SELECT * FROM ..."
        />
      </div>
    </div>
  );
};