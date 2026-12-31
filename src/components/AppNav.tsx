import { FileDown, Search } from 'lucide-react';
import { VIEWS, ViewId } from '../lib/nav';

interface AppNavProps {
  view: ViewId;
  onSearch: () => void;
  onExport: () => void;
}

export function AppNav({ view, onSearch, onExport }: AppNavProps) {
  return (
    <>
      <header className="sticky top-0 z-40 pt-[env(safe-area-inset-top)] bg-[#f3f0dc] border-b border-[#cfc9ac] no-print">
        <div className="max-w-[1200px] mx-auto h-14 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(2rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))] flex items-center justify-between gap-4">
          <a
            href="#top"
            title="العودة للواجهة الرئيسية"
            className="text-sm font-bold tracking-[0.18em] text-[#0f172a] whitespace-nowrap shrink-0 hover:text-[#890304]"
            dir="ltr"
          >
            MOSAIC
          </a>

          <nav
            className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-[#334155]"
            aria-label="أقسام الملف"
          >
            {VIEWS.map((item) => {
              const active = item.id === view;
              return (
                <a
                  key={item.id}
                  href={`#${item.anchor}`}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'border-[#890304] text-[#890304] font-semibold'
                      : 'border-transparent hover:text-[#0f172a]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onSearch}
              aria-label="بحث في الملف"
              className="min-h-[38px] inline-flex items-center gap-2 px-3 py-2 text-xs font-medium bg-[#faf8eb] text-[#0f172a] border border-[#cfc9ac] rounded-sm hover:border-[#890304] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#890304] shrink-0" />
              <span className="hidden sm:inline">بحث</span>
              <span className="hidden xl:inline text-[11px] text-[#4b5563]" dir="ltr">
                Ctrl+K
              </span>
            </button>

            <button
              type="button"
              onClick={onExport}
              className="min-h-[38px] inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-[#890304] text-[#f8f2bf] rounded-sm hover:bg-[#6d0203] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">تصدير الملف</span>
              <span className="sm:hidden">تصدير</span>
            </button>
          </div>
        </div>
      </header>

      {/* Fixed bottom navigation bar for phones & tablets */}
      <nav
        aria-label="التنقل بين الأقسام"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#f3f0dc] border-t border-[#cfc9ac] pb-[env(safe-area-inset-bottom)] no-print"
      >
        <div className="flex items-center gap-1 overflow-x-auto scroll-subtle px-2 py-1.5">
          {VIEWS.map((item) => {
            const active = item.id === view;
            return (
              <a
                key={`b-${item.id}`}
                href={`#${item.anchor}`}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[40px] inline-flex items-center justify-center px-3 text-xs whitespace-nowrap shrink-0 rounded-sm border ${
                  active
                    ? 'bg-[#890304] border-[#890304] text-[#f8f2bf] font-semibold'
                    : 'bg-[#faf8eb] border-[#cfc9ac] text-[#0f172a] font-medium'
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
