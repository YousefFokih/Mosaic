import React from 'react';
import { ScriptBeat } from '../data/campaignData';

interface ScriptTableProps {
  beats: ScriptBeat[];
  caption?: string;
}

export const ScriptTable: React.FC<ScriptTableProps> = ({ beats, caption }) => {
  return (
    <div className="space-y-2">
      {caption && <p className="text-xs text-[#435375]">{caption}</p>}

      {/* Mobile stacked card layout — effortless reading on iPhone & Android */}
      <div className="md:hidden border border-[#cfcaaa] rounded-sm overflow-hidden divide-y divide-[#d8d3b6]">
        {beats.map((beat, idx) => (
          <React.Fragment key={`m-${beat.time}-${idx}`}>
            {beat.actLabel && (
              <div className="bg-[#890304] px-3.5 py-2 text-xs font-semibold text-[#f8f2bf]">
                {beat.actLabel}
              </div>
            )}
            <div
              className={`p-3.5 space-y-2 ${
                beat.tag === 'silent'
                  ? 'bg-[#eef0f5]'
                  : beat.tag === 'omg'
                  ? 'bg-[#f8f2bf]'
                  : beat.tag === 'hook'
                  ? 'bg-[#f4e4e2]'
                  : 'bg-[#faf8eb]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium text-[#890304] tabular-nums" dir="ltr">
                  {beat.time}
                </span>
                {beat.tag === 'silent' && (
                  <span className="text-[11px] text-[#002263] font-medium">بصري صامت</span>
                )}
                {beat.tag === 'omg' && (
                  <span className="text-[11px] font-semibold text-[#890304]">لحظة أومج</span>
                )}
                {beat.tag === 'hook' && (
                  <span className="text-[11px] font-semibold text-[#890304]">خطاف الختام</span>
                )}
              </div>
              <p className="text-[13.5px] leading-[1.75] text-[#00113a]">{beat.visual}</p>
              <p className="text-[12.5px] leading-[1.7] text-[#002263] border-t border-[#d8d3b6]/80 pt-2">
                <span className="text-[#435375] font-medium">الصوت: </span>
                {beat.sound}
              </p>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Tablet & Desktop 3-column table */}
      <div className="hidden md:block overflow-x-auto scroll-subtle border border-[#cfcaaa] rounded-sm">
        <table className="w-full text-right text-sm border-collapse min-w-[680px]">
          <thead>
            <tr className="bg-[#e8e5c3] text-xs text-[#00113a] border-b border-[#cfcaaa]">
              <th className="py-3 px-4 font-semibold w-[140px] whitespace-nowrap">الثانية</th>
              <th className="py-3 px-4 font-semibold">الصورة (وصف بصري)</th>
              <th className="py-3 px-4 font-semibold w-[30%]">الصوت</th>
            </tr>
          </thead>
          <tbody>
            {beats.map((beat, idx) => (
              <React.Fragment key={`${beat.time}-${idx}`}>
                {beat.actLabel && (
                  <tr className="bg-[#890304] border-b border-[#890304]/60">
                    <td colSpan={3} className="py-2.5 px-4 text-xs font-semibold text-[#f8f2bf]">
                      {beat.actLabel}
                    </td>
                  </tr>
                )}
                <tr
                  className={`border-b border-[#d8d3b6] last:border-b-0 align-top ${
                    beat.tag === 'silent'
                      ? 'bg-[#eef0f5]'
                      : beat.tag === 'omg'
                      ? 'bg-[#f8f2bf]'
                      : beat.tag === 'hook'
                      ? 'bg-[#f4e4e2]'
                      : 'bg-[#faf8eb]'
                  }`}
                >
                  <td className="py-3.5 px-4 whitespace-nowrap align-top">
                    <span className="font-mono text-xs font-medium text-[#890304] tabular-nums block" dir="ltr">
                      {beat.time}
                    </span>
                    {beat.tag === 'silent' && (
                      <span className="text-[11px] text-[#002263] block mt-1">بصري صامت</span>
                    )}
                    {beat.tag === 'omg' && (
                      <span className="text-[11px] font-medium text-[#890304] block mt-1">لحظة أومج</span>
                    )}
                    {beat.tag === 'hook' && (
                      <span className="text-[11px] font-medium text-[#890304] block mt-1">خطاف الختام</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-[13.5px] leading-[1.8] text-[#00113a]">
                    {beat.visual}
                  </td>
                  <td className="py-3.5 px-4 text-[13px] leading-[1.75] text-[#002263]">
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
