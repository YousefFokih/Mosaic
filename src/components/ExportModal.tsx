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
    link.download = 'MOSAIC-Campaign-Bible-2027.md';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121b16]/82 backdrop-blur-sm p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[90dvh] overflow-y-auto scroll-subtle bg-[#1a2921] border border-[#d5ad61]/35 text-[#f5efdf] p-6 sm:p-7 space-y-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#f5efdf]/15 pb-4">
          <div className="space-y-1">
            <h2 id="export-modal-title" className="text-xl font-bold text-[#f5efdf]">
              تصدير الملف الكامل
            </h2>
            <p className="text-xs text-[#f5efdf]/65">
              كل الأقسام والسيناريوهات والديكور والستوري بورد في ملف واحد منظم.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#f5efdf]/60 hover:text-[#d5ad61] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="w-full min-h-[46px] flex items-center justify-between gap-4 px-5 py-3 bg-[#d5ad61] text-[#121b16] font-semibold text-sm hover:bg-[#e5c47c] transition-colors cursor-pointer"
          >
            <span>تحميل ملف Markdown منظم (.md)</span>
            <Download className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full min-h-[46px] flex items-center justify-between gap-4 px-5 py-3 bg-[#24382d] text-[#f5efdf] border border-[#f5efdf]/20 font-medium text-sm hover:border-[#d5ad61] hover:text-[#d5ad61] transition-colors cursor-pointer"
          >
            <span>طباعة أو حفظ كملف PDF</span>
            <Printer className="w-4 h-4 text-[#d5ad61] shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="w-full min-h-[46px] flex items-center justify-between gap-4 px-5 py-3 bg-[#121b16] text-[#f5efdf]/85 border border-[#f5efdf]/15 font-medium text-sm hover:border-[#d5ad61] hover:text-[#d5ad61] transition-colors cursor-pointer"
          >
            <span>{copied ? 'تم النسخ!' : 'نسخ النص الكامل للحافظة'}</span>
            {copied ? (
              <Check className="w-4 h-4 text-[#d5ad61] shrink-0" />
            ) : (
              <Copy className="w-4 h-4 text-[#f5efdf]/55 shrink-0" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
