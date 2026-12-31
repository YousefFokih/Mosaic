import React from 'react';
import { ScriptBeat } from '../data/campaignData';

interface ScriptTableProps {
  beats: ScriptBeat[];
  caption?: string;
}

export const ScriptTable: React.FC<ScriptTableProps> = ({ beats, caption }) => {
  return (
    <div className="space-y-4">
      {caption && <p className="text-xs text-[#667167]">{caption}</p>}

      {/* Mobile stacked card layout */}
      <div className="md:hidden border border-[#cfc5aa] overflow-hidden divide-y divide-[#cfc5aa]">
        {beats.map((beat, idx) => (
          <React.Fragment key={`m-${beat.time}-${idx}`}>
            {beat.actLabel && (
              <div className="bg-[#24382d] px-4 py-2.5 text-xs font-semibold text-[#d5ad61]">
                {beat.actLabel}
              </div>
            )}
            <div
              className={`p-4 space-y-2 ${
                beat.tag === 'omg' || beat.tag === 'hook'
                  ? 'bg-[#e4dbc6]/80'
                  : beat.tag === 'silent'
                  ? 'bg-[#eee6d5]'
                  : 'bg-[#f5efdf]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#b94f36] tabular-nums" dir="ltr">
                  {beat.time}
                </span>
                {beat.tag === 'silent' && (
                  <span className="text-[11px] text-[#465349] font-medium">بصري صامت</span>
                )}
                {beat.tag === 'omg' && (
                  <span className="text-[11px] font-bold text-[#b94f36]">لحظة أومج</span>
                )}
                {beat.tag === 'hook' && (
                  <span className="text-[11px] font-bold text-[#b94f36]">خطاف الختام</span>
                )}
              </div>
              <p className="text-[13.5px] leading-[1.8] text-[#1a2921]">{beat.visual}</p>
              <p className="text-[12.5px] leading-[1.7] text-[#465349] border-t border-[#cfc5aa] pt-2">
                <span className="text-[#667167] font-semibold">الصوت: </span>
                {beat.sound}
              </p>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Tablet & Desktop 3-column table */}
      <div className="hidden md:block overflow-x-auto scroll-subtle border border-[#cfc5aa]">
        <table className="w-full text-right text-sm border-collapse min-w-[680px]">
          <thead>
            <tr className="bg-[#1a2921] text-xs text-[#f5efdf] border-b border-[#1a2921]">
              <th className="py-3.5 px-5 font-semibold w-[140px] whitespace-nowrap text-[#d5ad61]">
                الثانية
              </th>
              <th className="py-3.5 px-5 font-semibold">الصورة (وصف بصري)</th>
              <th className="py-3.5 px-5 font-semibold w-[30%]">الصوت</th>
            </tr>
          </thead>
          <tbody>
            {beats.map((beat, idx) => (
              <React.Fragment key={`${beat.time}-${idx}`}>
                {beat.actLabel && (
                  <tr className="bg-[#24382d] border-b border-[#1a2921]">
                    <td colSpan={3} className="py-2.5 px-5 text-xs font-semibold text-[#d5ad61]">
                      {beat.actLabel}
                    </td>
                  </tr>
                )}
                <tr
                  className={`border-b border-[#cfc5aa] last:border-b-0 align-top ${
                    beat.tag === 'omg' || beat.tag === 'hook'
                      ? 'bg-[#e4dbc6]/80'
                      : beat.tag === 'silent'
                      ? 'bg-[#eee6d5]'
                      : 'bg-[#f5efdf]'
                  }`}
                >
                  <td className="py-4 px-5 whitespace-nowrap align-top">
                    <span className="text-xs font-bold text-[#b94f36] tabular-nums block" dir="ltr">
                      {beat.time}
                    </span>
                    {beat.tag === 'silent' && (
                      <span className="text-[11px] text-[#465349] block mt-1">بصري صامت</span>
                    )}
                    {beat.tag === 'omg' && (
                      <span className="text-[11px] font-bold text-[#b94f36] block mt-1">لحظة أومج</span>
                    )}
                    {beat.tag === 'hook' && (
                      <span className="text-[11px] font-bold text-[#b94f36] block mt-1">خطاف الختام</span>
                    )}
                  </td>
                  <td className="py-4 px-5 text-[13.5px] leading-[1.85] text-[#1a2921]">
                    {beat.visual}
                  </td>
                  <td className="py-4 px-5 text-[13px] leading-[1.8] text-[#465349]">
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
