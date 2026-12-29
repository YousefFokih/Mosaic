import React from 'react';
import { ScriptBeat } from '../data/campaignData';

interface ScriptTableProps {
  beats: ScriptBeat[];
  caption?: string;
}

export const ScriptTable: React.FC<ScriptTableProps> = ({ beats, caption }) => {
  return (
    <div className="space-y-4">
      {caption && <p className="text-xs text-[#4b5563]">{caption}</p>}

      {/* Mobile stacked card layout */}
      <div className="md:hidden border border-[#cfc9ac] rounded-sm overflow-hidden divide-y divide-[#cfc9ac]">
        {beats.map((beat, idx) => (
          <React.Fragment key={`m-${beat.time}-${idx}`}>
            {beat.actLabel && (
              <div className="bg-[#890304] px-4 py-2 text-xs font-semibold text-[#f8f2bf]">
                {beat.actLabel}
              </div>
            )}
            <div
              className={`p-4 space-y-2 ${
                beat.tag === 'omg' || beat.tag === 'hook'
                  ? 'bg-[#e8e5c3]'
                  : beat.tag === 'silent'
                  ? 'bg-[#f3f0dc]'
                  : 'bg-[#faf8eb]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#890304] tabular-nums" dir="ltr">
                  {beat.time}
                </span>
                {beat.tag === 'silent' && (
                  <span className="text-[11px] text-[#334155] font-medium">بصري صامت</span>
                )}
                {beat.tag === 'omg' && (
                  <span className="text-[11px] font-semibold text-[#890304]">لحظة أومج</span>
                )}
                {beat.tag === 'hook' && (
                  <span className="text-[11px] font-semibold text-[#890304]">خطاف الختام</span>
                )}
              </div>
              <p className="text-[13.5px] leading-[1.75] text-[#0f172a]">{beat.visual}</p>
              <p className="text-[12.5px] leading-[1.7] text-[#334155] border-t border-[#cfc9ac] pt-2">
                <span className="text-[#4b5563] font-medium">الصوت: </span>
                {beat.sound}
              </p>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Tablet & Desktop 3-column table */}
      <div className="hidden md:block overflow-x-auto scroll-subtle border border-[#cfc9ac] rounded-sm">
        <table className="w-full text-right text-sm border-collapse min-w-[680px]">
          <thead>
            <tr className="bg-[#e8e5c3] text-xs text-[#0f172a] border-b border-[#cfc9ac]">
              <th className="py-3 px-4 font-semibold w-[140px] whitespace-nowrap">الثانية</th>
              <th className="py-3 px-4 font-semibold">الصورة (وصف بصري)</th>
              <th className="py-3 px-4 font-semibold w-[30%]">الصوت</th>
            </tr>
          </thead>
          <tbody>
            {beats.map((beat, idx) => (
              <React.Fragment key={`${beat.time}-${idx}`}>
                {beat.actLabel && (
                  <tr className="bg-[#890304] border-b border-[#890304]">
                    <td colSpan={3} className="py-2 px-4 text-xs font-semibold text-[#f8f2bf]">
                      {beat.actLabel}
                    </td>
                  </tr>
                )}
                <tr
                  className={`border-b border-[#cfc9ac] last:border-b-0 align-top ${
                    beat.tag === 'omg' || beat.tag === 'hook'
                      ? 'bg-[#e8e5c3]'
                      : beat.tag === 'silent'
                      ? 'bg-[#f3f0dc]'
                      : 'bg-[#faf8eb]'
                  }`}
                >
                  <td className="py-4 px-4 whitespace-nowrap align-top">
                    <span className="text-xs font-semibold text-[#890304] tabular-nums block" dir="ltr">
                      {beat.time}
                    </span>
                    {beat.tag === 'silent' && (
                      <span className="text-[11px] text-[#334155] block mt-1">بصري صامت</span>
                    )}
                    {beat.tag === 'omg' && (
                      <span className="text-[11px] font-semibold text-[#890304] block mt-1">لحظة أومج</span>
                    )}
                    {beat.tag === 'hook' && (
                      <span className="text-[11px] font-semibold text-[#890304] block mt-1">خطاف الختام</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-[13.5px] leading-[1.8] text-[#0f172a]">
                    {beat.visual}
                  </td>
                  <td className="py-4 px-4 text-[13px] leading-[1.75] text-[#334155]">
                    {beat.sound}
                  </td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
