'use client';

import React from 'react';

interface PreviewTableProps {
  headers: string[];
  rows: any[];
}

export function PreviewTable({ headers, rows }: PreviewTableProps) {
  if (!headers.length || !rows.length) return null;

  return (
    <div className="w-full overflow-hidden border border-black dark:border-white bg-transparent">
      <div className="overflow-auto max-h-[400px]">
        <table className="w-full text-sm text-left font-mono">
          <thead className="sticky top-0 z-10 text-[10px] uppercase tracking-widest bg-black text-white dark:bg-white dark:text-black">
            <tr>
              {headers.map((header, i) => (
                <th key={i} className="px-6 py-3 whitespace-nowrap font-bold border-b border-black dark:border-white">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black dark:divide-white">
            {rows.map((row, rowIndex) => (
              <tr 
                key={rowIndex}
                className="hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
              >
                {headers.map((header, colIndex) => (
                  <td key={colIndex} className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white last:border-r-0">
                    {row[header] || '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
