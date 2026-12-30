'use client'

import React, { useState, useEffect } from 'react';

export default function ResumePage() {
  const [latexSource, setLatexSource] = useState('');
  const [pdfReady, setPdfReady] = useState(false);
  const [pdfUrl, setPdfUrl] = useState('/api/resume/pdf');
  const [isLoading, setIsLoading] = useState(true);
  const [isCompiling, setIsCompiling] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    return () => {
      if (pdfUrl.startsWith('blob:')) {
        window.URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  useEffect(() => {
    loadResume();
  }, []);

  const loadResume = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Load LaTeX source (for PDF compilation) and verify PDF preview availability.
      const [sourceResponse, pdfResponse] = await Promise.all([
        fetch('/api/resume/source'),
        fetch('/api/resume/pdf')
      ]);
      
      if (!sourceResponse.ok) {
        throw new Error('Failed to load LaTeX source');
      }
      
      const sourceData = await sourceResponse.json();
      setLatexSource(sourceData.latexContent);

      if (pdfResponse.ok) {
        setPdfReady(true);
        // Refresh the iframe URL to avoid stale PDF cache in dev and preview recent edits.
        setPdfUrl(`/api/resume/pdf?v=${Date.now()}`);
      } else {
        // Fallback to a freshly compiled PDF so preview remains accurate.
        const compileResponse = await fetch('/api/resume/compile', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ latexContent: sourceData.latexContent }),
        });

        if (!compileResponse.ok) {
          setPdfReady(false);
          setError('Resume PDF preview is unavailable. Use Download PDF to generate the latest file.');
        } else {
          const blob = await compileResponse.blob();
          const objectUrl = window.URL.createObjectURL(blob);
          setPdfUrl(objectUrl);
          setPdfReady(true);
        }
      }
    } catch (err) {
      console.error('Error loading resume:', err);
      setError(err.message || 'Failed to load resume');
      setPdfReady(false);
    } finally {
      setIsLoading(false);
    }
  };


  const handleDownloadPDF = async () => {
    try {
      setIsCompiling(true);
      setError(null);

      const response = await fetch('/api/resume/compile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ latexContent: latexSource }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to compile PDF');
      }

      // Get the PDF blob
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Swayam_Dani_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error downloading PDF:', err);
      setError(err.message);
    } finally {
      setIsCompiling(false);
    }
  };

  return (
    <div className="shell py-10 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="display text-[clamp(2.75rem,10vw,9rem)]">Resume</h1>
        <button
          type="button"
          onClick={handleDownloadPDF}
          disabled={isCompiling || !latexSource}
          className="button button-solid"
        >
          {isCompiling ? 'Building PDF…' : 'Download PDF'}
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-6 border-t border-accent pt-4 text-accent">
          {error}
        </p>
      )}

      <div className="mt-10 border border-rule" aria-busy={isLoading}>
        {pdfReady ? (
          <iframe src={pdfUrl} title="Resume PDF" className="block h-[70vh] w-full bg-white lg:h-[75rem]" />
        ) : (
          <p className="px-6 py-16">{isLoading ? 'Loading resume…' : 'No preview available.'}</p>
        )}
      </div>
    </div>
  );
}
