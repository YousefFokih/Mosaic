import { FileDown, Search } from 'lucide-react';
import { VIEWS, ViewId } from '../lib/nav';
import { MosaicMark } from './MosaicMark';

interface AppNavProps {
  view: ViewId;
  onSearch: () => void;
  onExport: () => void;
}

export function AppNav({ view, onSearch, onExport }: AppNavProps) {
  return (
    <>
      <header className="sticky top-0 z-40 pt-[env(safe-area-inset-top)] bg-[#121b16]/95 backdrop-blur-md border-b border-[#f5efdf]/12 text-[#f5efdf] no-print">
        <div className="max-w-[1240px] mx-auto h-16 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:pl-[max(2.25rem,env(safe-area-inset-left))] sm:pr-[max(2.25rem,env(safe-area-inset-right))] flex items-center justify-between gap-6">
          <a
            href="#guide"
            title="الرئيسية — دليل الإنتاج"
            className="inline-flex items-center gap-2.5 text-[15px] font-bold tracking-[0.16em] text-[#f5efdf] whitespace-nowrap shrink-0 hover:text-[#d5ad61] transition-colors"
            dir="ltr"
          >
            <MosaicMark className="w-7! h-7!" />
            <span>MOSAIC</span>
          </a>

          <nav
            className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-[#f5efdf]/72"
            aria-label="أقسام الدليل"
          >
            {VIEWS.map((item) => {
              const active = item.id === view;
              return (
                <a
                  key={item.id}
                  href={`#${item.anchor}`}
                  aria-current={active ? 'page' : undefined}
                  className={`relative whitespace-nowrap shrink-0 py-1.5 border-b transition-colors ${
                    active
                      ? 'border-[#d5ad61] text-[#d5ad61] font-semibold'
                      : 'border-transparent hover:text-[#f5efdf] hover:border-[#f5efdf]/35'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onSearch}
              aria-label="بحث في الملف"
              className="min-h-[38px] inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-[#1a2921] text-[#f5efdf]/90 border border-[#f5efdf]/20 hover:border-[#d5ad61] hover:text-[#d5ad61] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#d5ad61] shrink-0" />
              <span className="hidden sm:inline">بحث</span>
              <span className="hidden xl:inline text-[11px] text-[#f5efdf]/45" dir="ltr">
                Ctrl+K
              </span>
            </button>

            <button
              type="button"
              onClick={onExport}
              className="min-h-[38px] inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold bg-[#d5ad61] text-[#121b16] hover:bg-[#e5c47c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">تصدير</span>
            </button>
          </div>
        </div>
      </header>

      {/* Fixed bottom navigation bar for phones & tablets */}
      <nav
        aria-label="التنقل بين الأقسام"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#121b16]/96 backdrop-blur-md border-t border-[#f5efdf]/15 pb-[env(safe-area-inset-bottom)] no-print"
      >
        <div className="flex items-center gap-1.5 overflow-x-auto scroll-subtle px-2.5 py-2">
          {VIEWS.map((item) => {
            const active = item.id === view;
            return (
              <a
                key={`b-${item.id}`}
                href={`#${item.anchor}`}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[38px] inline-flex items-center justify-center px-3.5 text-xs whitespace-nowrap shrink-0 border transition-colors ${
                  active
                    ? 'bg-[#d5ad61] border-[#d5ad61] text-[#121b16] font-semibold'
                    : 'bg-[#1a2921] border-[#f5efdf]/15 text-[#f5efdf]/80 font-medium'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
