
import React, { useState } from 'react';
import { TableSchema, Language } from '../types';
import { UI_TEXT } from '../constants';

interface SchemaViewerProps {
  schema: TableSchema;
  lang: Language;
}

export const SchemaViewer: React.FC<SchemaViewerProps> = ({ schema, lang }) => {
  const t = UI_TEXT[lang];
  const [view, setView] = useState<'structure' | 'data'>('structure');

  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-purple-400 font-bold uppercase text-xs tracking-wider">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
          </svg>
          {t.schema}
        </div>
        <div className="flex bg-gray-900 rounded p-0.5">
           <button 
             onClick={() => setView('structure')}
             className={`px-2 py-1 text-xs rounded transition-colors ${view === 'structure' ? 'bg-gray-700 text-white' : 'text-gray-500 hover:text-gray-300'}`}
           >
             {t.viewStructure}
           </button>
           <button 
             onClick={() => setView('data')}
             className={`px-2 py-1 text-xs rounded transition-colors ${view === 'data' ? 'bg-gray-700 text-white' : 'text-gray-500 hover:text-gray-300'}`}
           >
             {t.viewData}
           </button>
        </div>
      </div>
      
      <div className="font-mono text-lg text-white mb-2 font-semibold">
        {t.table}: <span className="text-blue-400">{schema.tableName}</span>
      </div>

      {view === 'structure' ? (
        <ul className="space-y-1 overflow-y-auto flex-1">
          {schema.columns.map((col) => (
            <li key={col.name} className="flex justify-between items-center text-sm border-b border-gray-700/50 pb-1 last:border-0">
              <div className="flex items-center gap-2">
                 <span className="text-gray-300 font-medium">{col.name}</span>
              </div>
              <div className="text-gray-500 text-xs">{col.type}</div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-xs text-left">
            <thead className="text-gray-500 font-medium border-b border-gray-700">
              <tr>
                {schema.columns.map(col => <th key={col.name} className="p-1">{col.name}</th>)}
              </tr>
            </thead>
            <tbody className="text-gray-400 font-mono">
              {schema.sampleRows.map((row, idx) => (
                <tr key={idx} className="border-b border-gray-700/30 last:border-0">
                  {schema.columns.map(col => (
                    <td key={col.name} className="p-1 truncate max-w-[100px]" title={String(row[col.name])}>
                      {row[col.name]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-xs text-gray-600 mt-2 italic text-center">
            * Sample data preview
          </div>
        </div>
      )}
    </div>
  );
};
