
import React, { useState, useEffect } from 'react';
import { SqlResult, Language, ChartConfig } from '../types';
import { UI_TEXT } from '../constants';
import { SimpleChart } from './SimpleChart';

interface ResultTableProps {
  result: SqlResult | null;
  lang: Language;
  chartConfig?: ChartConfig;
}

export const ResultTable: React.FC<ResultTableProps> = ({ result, lang, chartConfig }) => {
  const t = UI_TEXT[lang];
  const [view, setView] = useState<'table' | 'chart'>('table');

  // Switch to chart if available and result is fresh
  useEffect(() => {
    if (result && result.success && chartConfig) {
       setView('chart');
    } else {
       setView('table');
    }
  }, [result, chartConfig]);

  if (!result) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500 italic">
        {lang === 'zh' ? '在此处执行查询以查看结果。' : 'Execute a query to see results here.'}
      </div>
    );
  }

  if (!result.success) {
    return (
      <div className="p-4 bg-red-900/20 border border-red-800 rounded-lg text-red-200">
        <div className="flex items-center gap-2 mb-2 font-bold text-red-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {t.executionError}
        </div>
        <p>{result.message}</p>
        <p className="mt-2 text-sm text-red-300 opacity-75">{result.explanation}</p>
      </div>
    );
  }

  if (result.data.length === 0) {
    return (
      <div className="p-4 bg-gray-800 rounded-lg text-gray-300">
        {t.querySuccessNoData}
        <div className="mt-2 text-sm text-blue-400">{result.explanation}</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="mb-2 flex justify-between items-end">
        <span className="text-xs text-green-400 font-mono">
          {result.data.length} {t.rowsReturned} • {result.explanation}
        </span>
        
        {/* Toggle Buttons */}
        {chartConfig && (
          <div className="flex bg-gray-800 rounded p-1 border border-gray-700">
            <button
              onClick={() => setView('table')}
              className={`px-3 py-1 text-xs rounded transition-colors ${view === 'table' ? 'bg-gray-700 text-white font-bold' : 'text-gray-400 hover:text-white'}`}
            >
              {t.viewTable}
            </button>
            <button
              onClick={() => setView('chart')}
              className={`px-3 py-1 text-xs rounded transition-colors ${view === 'chart' ? 'bg-blue-600 text-white font-bold' : 'text-gray-400 hover:text-white'}`}
            >
              {t.viewChart}
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-hidden border border-gray-700 rounded-lg bg-[#1e1e1e] shadow-inner relative">
        {view === 'table' ? (
          <div className="overflow-auto h-full">
            <table className="min-w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-800 sticky top-0">
                <tr>
                  {result.columns.map((col) => (
                    <th key={col} className="px-4 py-3 font-medium text-gray-300 border-b border-gray-700">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {result.data.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-800/50 transition-colors">
                    {result.columns.map((col) => (
                      <td key={col} className="px-4 py-2 text-gray-400 font-mono">
                        {row[col]?.toString() ?? <span className="text-gray-600 italic">NULL</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="h-full w-full p-4">
             {chartConfig ? (
                <SimpleChart data={result.data} config={chartConfig} />
             ) : (
                <div className="text-center text-gray-500 mt-10">{t.noChartData}</div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};
