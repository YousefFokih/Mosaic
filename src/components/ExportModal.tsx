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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#00113a]/60 backdrop-blur-[2px] p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[90dvh] overflow-y-auto scroll-subtle bg-[#faf8eb] border border-[#b6b08d] rounded-sm p-5 sm:p-6 space-y-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#cfcaaa] pb-4">
          <div>
            <h2 id="export-modal-title" className="font-display text-2xl text-[#00113a]">
              تصدير الملف الكامل
            </h2>
            <p className="text-xs text-[#435375] mt-1">
              كل الأقسام والسيناريوهات والديكور والستوري بورد في ملف واحد منظم.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#435375] hover:text-[#00113a] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="w-full min-h-[44px] flex items-center justify-between gap-3 px-4 py-3 bg-[#890304] text-[#f8f2bf] font-semibold text-sm rounded-sm hover:bg-[#6d0203] transition-colors cursor-pointer"
          >
            <span>تحميل ملف Markdown منظم (.md)</span>
            <Download className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full min-h-[44px] flex items-center justify-between gap-3 px-4 py-3 bg-[#e8e5c3] text-[#00113a] border border-[#b6b08d] font-medium text-sm rounded-sm hover:border-[#890304] transition-colors cursor-pointer"
          >
            <span>طباعة أو حفظ كملف PDF</span>
            <Printer className="w-4 h-4 text-[#890304] shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="w-full min-h-[44px] flex items-center justify-between gap-3 px-4 py-3 bg-[#f3f0dc] text-[#002263] border border-[#cfcaaa] font-medium text-sm rounded-sm hover:border-[#002263]/50 transition-colors cursor-pointer"
          >
            <span>{copied ? 'تم النسخ!' : 'نسخ النص الكامل للحافظة'}</span>
            {copied ? (
              <Check className="w-4 h-4 text-[#890304] shrink-0" />
            ) : (
              <Copy className="w-4 h-4 text-[#435375] shrink-0" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
