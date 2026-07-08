'use client';

import React from 'react';

interface CrmRecord {
  created_at?: string;
  name?: string;
  email?: string;
  country_code?: string;
  mobile_without_country_code?: string;
  company?: string;
  city?: string;
  state?: string;
  country?: string;
  lead_owner?: string;
  crm_status?: string;
  crm_note?: string;
  data_source?: string;
  possession_time?: string;
  description?: string;
}

interface ResultTableProps {
  records: CrmRecord[];
}

export function ResultTable({ records }: ResultTableProps) {
  if (!records.length) return null;

  const headers = [
    'created_at', 'name', 'email', 'country_code', 'mobile',
    'company', 'city', 'state', 'country', 'lead_owner', 
    'crm_status', 'crm_note', 'data_source', 'possession_time', 'description'
  ];

  return (
    <div className="w-full overflow-hidden border border-black dark:border-white bg-transparent">
      <div className="overflow-auto max-h-[500px]">
        <table className="w-full text-sm text-left font-mono">
          <thead className="sticky top-0 z-10 text-[10px] uppercase tracking-widest bg-black text-white dark:bg-white dark:text-black">
            <tr>
              {headers.map((header, i) => (
                <th key={i} className="px-6 py-3 whitespace-nowrap font-bold border-b border-black dark:border-white">
                  {header.replace('_', ' ')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black dark:divide-white">
            {records.map((row, rowIndex) => (
              <tr 
                key={rowIndex}
                className="hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
              >
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">{row.created_at || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap font-bold border-r border-black dark:border-white">{row.name || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">{row.email || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">{row.country_code || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">{row.mobile_without_country_code || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">{row.company || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">{row.city || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">{row.state || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">{row.country || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">{row.lead_owner || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">
                  {row.crm_status ? (
                    <span className="inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-black text-white dark:bg-white dark:text-black">
                      {row.crm_status.replace(/_/g, ' ')}
                    </span>
                  ) : '-'}
                </td>
                <td className="px-6 py-3 max-w-[200px] truncate border-r border-black dark:border-white" title={row.crm_note}>{row.crm_note || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">{row.data_source || '-'}</td>
                <td className="px-6 py-3 whitespace-nowrap border-r border-black dark:border-white">{row.possession_time || '-'}</td>
                <td className="px-6 py-3 max-w-[200px] truncate">{row.description || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
