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
        className="w-full max-w-md bg-[#001a4e] border border-[#41597e] rounded-sm p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#254172] pb-4">
          <div>
            <h2 id="export-modal-title" className="font-display text-2xl text-[#e8e5c3]">
              تصدير الملف الكامل
            </h2>
            <p className="text-xs text-[#b5b6a5] mt-1">
              كل الأقسام التسعة والسيناريوهات والجداول في ملف واحد منظم.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="p-1.5 text-[#b5b6a5] hover:text-[#e8e5c3] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-[#890304] text-[#f8f2bf] font-semibold text-sm rounded-sm hover:bg-[#a80c0e] transition-colors cursor-pointer"
          >
            <span>تحميل ملف Markdown منظم (.md)</span>
            <Download className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-[#002263] text-[#e8e5c3] border border-[#41597e] font-medium text-sm rounded-sm hover:border-[#f8f2bf] transition-colors cursor-pointer"
          >
            <span>طباعة أو حفظ كملف PDF</span>
            <Printer className="w-4 h-4 text-[#f8f2bf] shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-[#001a4e] text-[#e8e5c3] border border-[#254172] font-medium text-sm rounded-sm hover:border-[#41597e] transition-colors cursor-pointer"
          >
            <span>{copied ? 'تم النسخ!' : 'نسخ النص الكامل للحافظة'}</span>
            {copied ? (
              <Check className="w-4 h-4 text-[#f8f2bf] shrink-0" />
            ) : (
              <Copy className="w-4 h-4 text-[#b5b6a5] shrink-0" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
