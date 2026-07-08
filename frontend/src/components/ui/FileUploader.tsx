'use client';

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
}

export function FileUploader({ onFileSelect, selectedFile }: FileUploaderProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.csv']
    },
    maxFiles: 1,
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative flex flex-col items-center justify-center w-full p-12 border-2 border-black dark:border-white cursor-pointer transition-colors duration-200",
        isDragActive ? "bg-black text-white dark:bg-white dark:text-black" : "bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-900",
        isDragReject && "border-red-600 bg-red-50 text-red-900 dark:bg-red-950 dark:text-red-200",
        selectedFile && "border-black dark:border-white bg-neutral-50 dark:bg-neutral-900"
      )}
    >
      <input {...getInputProps()} />
      
      <div className="flex flex-col items-center justify-center space-y-4 text-center font-mono">
        {selectedFile ? (
          <>
            <div className="flex items-center justify-center w-12 h-12 border border-black dark:border-white bg-black dark:bg-white text-white dark:text-black">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider">File Selected</p>
              <p className="mt-1 text-xs opacity-70 truncate max-w-[250px]">{selectedFile.name}</p>
            </div>
          </>
        ) : (
          <>
            <div className={cn(
              "flex items-center justify-center w-12 h-12 border border-black dark:border-white transition-colors",
              isDragActive ? "bg-white text-black dark:bg-black dark:text-white" : "bg-transparent"
            )}>
              {isDragActive ? (
                <FileText className="w-5 h-5 animate-pulse" />
              ) : (
                <Upload className="w-5 h-5" />
              )}
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider">
                {isDragActive ? "Drop to parse" : "Upload Data"}
              </p>
              <p className="mt-2 text-xs opacity-60">
                DRAG & DROP OR CLICK TO BROWSE. CSV FORMAT ONLY.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
