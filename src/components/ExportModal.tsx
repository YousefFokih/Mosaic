import React, { useState } from 'react';
import { Check, Copy, Download, Printer, X } from 'lucide-react';
import { buildFullMarkdownExport } from '../data/campaignData';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, onNotify }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleDownloadMarkdown = () => {
    const content = buildFullMarkdownExport();
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'MOZAIK-Campaign-Bible-2027.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify('تم تحميل ملف الحملة الكامل (.md)');
  };

  const handleCopyMarkdown = async () => {
    const content = buildFullMarkdownExport();
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      onNotify('تم نسخ الملف الكامل للحافظة');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('تعذر النسخ التلقائي — استخدم زر التحميل.');
    }
  };

  const handlePrint = () => {
    onClose();
    window.setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#1A1816] border border-[#3B352D] rounded-sm p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#2E2A25] pb-4">
          <div>
            <h2 id="export-modal-title" className="font-display text-2xl text-[#F2ECE1]">
              تصدير الملف الكامل
            </h2>
            <p className="text-xs text-[#A8A095] mt-1">
              كل الأقسام التسعة والسيناريوهات والجداول في ملف واحد منظم.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="p-1.5 text-[#A8A095] hover:text-[#F2ECE1] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-[#C89B4B] text-[#121110] font-semibold text-sm rounded-sm hover:bg-[#DFBD7D] transition-colors cursor-pointer"
          >
            <span>تحميل ملف Markdown منظم (.md)</span>
            <Download className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-[#24201C] text-[#F2ECE1] border border-[#3B352D] font-medium text-sm rounded-sm hover:border-[#C89B4B] transition-colors cursor-pointer"
          >
            <span>طباعة أو حفظ كملف PDF</span>
            <Printer className="w-4 h-4 text-[#C89B4B] shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-[#161412] text-[#DDD5C8] border border-[#2E2A25] font-medium text-sm rounded-sm hover:border-[#5A5247] transition-colors cursor-pointer"
          >
            <span>{copied ? 'تم النسخ!' : 'نسخ النص الكامل للحافظة'}</span>
            {copied ? (
              <Check className="w-4 h-4 text-[#C89B4B] shrink-0" />
            ) : (
              <Copy className="w-4 h-4 text-[#A8A095] shrink-0" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
