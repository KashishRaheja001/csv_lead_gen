'use client';

import React, { useState } from 'react';
import Papa from 'papaparse';
import { FileUploader } from '@/components/ui/FileUploader';
import { PreviewTable } from '@/components/ui/PreviewTable';
import { ResultTable } from '@/components/ui/ResultTable';
import { ThemeToggle } from '@/components/ThemeToggle';
import { AlertTriangle, Database } from 'lucide-react';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [previewHeaders, setPreviewHeaders] = useState<string[]>([]);
  const [previewRows, setPreviewRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [results, setResults] = useState<{
    successfully_parsed_records: any[];
    total_imported: number;
    total_skipped: number;
  } | null>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setError(null);
    setResults(null);
    
    Papa.parse(selectedFile, {
      header: true,
      preview: 50,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.meta.fields) {
          setPreviewHeaders(results.meta.fields);
        }
        setPreviewRows(results.data);
      },
      error: (error) => {
        setError(`Failed to parse CSV preview: ${error.message}`);
      }
    });
  };

  const handleConfirmImport = async () => {
    if (!file) return;
    
    setLoading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/upload';
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        throw new Error(errData?.error || 'Failed to import CSV');
      }
      
      const data = await response.json();
      setResults(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 space-y-16">
        
        {/* Header / Nav */}
        <header className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-black dark:border-white pb-6 space-y-6 md:space-y-0">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-8 h-8 bg-black text-white dark:bg-white dark:text-black">
                <Database className="w-4 h-4" />
              </div>
              <span className="font-mono text-xs uppercase tracking-widest font-bold">GrowEasy / Data Protocol</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
              CRM Importer
            </h1>
            <p className="mt-4 text-lg md:text-xl font-medium max-w-2xl opacity-80">
              Upload raw lead data. The system intelligently maps and standardizes it into the canonical CRM schema.
            </p>
          </div>
          <div className="flex items-center justify-end">
            <ThemeToggle />
          </div>
        </header>

        {/* Step 1: Upload */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-black/20 dark:border-white/20 pb-2">
            <h2 className="text-2xl font-bold tracking-tight">01. INGESTION</h2>
            <span className="font-mono text-xs opacity-50 uppercase">Accepts valid CSV</span>
          </div>
          <FileUploader onFileSelect={handleFileSelect} selectedFile={file} />
        </section>

        {/* Error State */}
        {error && (
          <div className="p-6 border-2 border-red-600 bg-red-50 text-red-900 dark:bg-red-950/30 dark:text-red-200 flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 shrink-0" />
            <div>
              <p className="font-bold uppercase tracking-wider text-sm">System Error</p>
              <p className="mt-1 font-mono text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Step 2: Preview & Confirm */}
        {file && !results && (
          <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-end justify-between border-b border-black/20 dark:border-white/20 pb-2">
              <h2 className="text-2xl font-bold tracking-tight">02. PREVIEW & SYNC</h2>
              
              <button
                onClick={handleConfirmImport}
                disabled={loading}
                className="inline-flex items-center justify-center px-8 py-3 bg-black text-white dark:bg-white dark:text-black font-bold uppercase tracking-wider text-sm hover:bg-neutral-800 dark:hover:bg-neutral-200 focus:outline-none disabled:opacity-50 transition-colors"
              >
                {loading ? 'Processing...' : 'Confirm Sync'}
              </button>
            </div>
            
            <PreviewTable headers={previewHeaders} rows={previewRows} />
          </section>
        )}

        {/* Step 3: Results */}
        {results && (
          <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between border-b border-black/20 dark:border-white/20 pb-2">
              <h2 className="text-2xl font-bold tracking-tight">03. EXTRACTED DATA</h2>
              <button 
                onClick={() => { setFile(null); setResults(null); }}
                className="font-mono text-sm font-bold uppercase underline hover:no-underline"
              >
                Reset Session
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-0 border border-black dark:border-white mb-8">
              <div className="p-6 border-r border-black dark:border-white bg-transparent">
                <p className="font-mono text-xs font-bold uppercase tracking-widest opacity-70">Imported</p>
                <p className="text-5xl font-bold mt-2">{results.total_imported}</p>
              </div>
              <div className="p-6 bg-transparent">
                <p className="font-mono text-xs font-bold uppercase tracking-widest opacity-70">Skipped</p>
                <p className="text-5xl font-bold mt-2">{results.total_skipped}</p>
              </div>
            </div>

            <ResultTable records={results.successfully_parsed_records} />
            
          </section>
        )}

      </div>
    </main>
  );
}
